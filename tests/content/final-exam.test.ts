import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import katex from 'katex';
import { bank, legacyBank, v2Bank } from '../../src/lib/final-exam/bank.ts';
import {
  grade,
  projectPaper,
  reconstruct,
  selectQuestions,
} from '../../src/lib/final-exam/engine.ts';
import {
  completed,
  parseHistory,
  parseResponses,
  validStoredPaper,
} from '../../src/lib/final-exam/responses.ts';
import {
  BANK_VERSION,
  DURATION_MS,
  blueprint,
  legacyBlueprint,
  topics,
  type History,
  type Responses,
} from '../../src/lib/final-exam/types.ts';
import { equivalentNumber } from '../../src/lib/training-exams/grading.ts';
import { authRoute, safeReturn } from '../../src/lib/auth/policy.ts';

const perfect = (ids: string[]): Responses =>
  Object.fromEntries(
    ids.map((id) => {
      const q = bank.find((q) => q.id === id)!;
      return [
        id,
        q.type === 'written'
          ? 'Démarche rédigée'
          : q.type === 'numeric'
            ? Object.fromEntries(q.fields.map((f) => [f.id, f.answer]))
            : q.answer,
      ];
    }),
  );
test('212 complete original items cover all blueprint slots; keys, rubrics, links and mathematics render', () => {
  assert.equal(bank.length, 212);
  assert.equal(new Set(bank.map((q) => q.id)).size, 212);
  assert.equal(new Set(bank.map((q) => q.family)).size, 212);
  assert.equal(new Set(bank.map((q) => q.prompt)).size, 212);
  for (const slot of blueprint) {
    const pool = bank.filter((q) => q.slot === slot.slot);
    assert.ok(pool.length >= 10);
    assert.equal(v2Bank.filter((q) => q.slot === slot.slot).length, 10);
    for (const q of pool) {
      assert.equal(q.topic, slot.topic);
      assert.equal(q.marks, slot.marks);
      assert.equal(q.minutes, slot.minutes);
      assert.equal(q.difficulty, slot.difficulty);
    }
  }
  assert.equal(
    blueprint.reduce((s, b) => s + b.marks, 0),
    68,
  );
  assert.equal(
    blueprint.reduce((s, b) => s + b.minutes, 0),
    122,
  );
  for (const q of bank) {
    for (const field of [
      'objective',
      'explanation',
      'pitfall',
      'verification',
    ] as const)
      assert.ok(q[field].length > 10, q.id + field);
    assert.ok(
      ['md', 'mdx'].some((ext) =>
        existsSync(`content/lessons/${q.lessonId}/fr.${ext}`),
      ),
      q.id,
    );
    if (q.type === 'written')
      assert.equal(
        q.rubric.reduce((s, r) => s + r.points, 0),
        q.marks,
      );
    else if (q.type === 'numeric') {
      assert.ok(q.fields.length > 0);
      for (const f of q.fields)
        assert.ok(equivalentNumber(f.answer, f.answer), q.id);
    } else {
      assert.equal(q.answer.length, q.type === 'single' ? 1 : q.answer.length);
      assert.ok(q.answer.length > 0);
      assert.equal(new Set(q.answer).size, q.answer.length);
      for (const a of q.answer) assert.ok(q.options.some((o) => o.id === a));
      assert.equal(
        new Set(q.options.map((o) => o.label)).size,
        q.options.length,
        q.id,
      );
      for (const o of q.options) assert.ok(o.feedback.length > 10);
    }
    const walk = (v: unknown) => {
      if (typeof v === 'string')
        for (const m of v.matchAll(/\$([^$]+)\$/g))
          katex.renderToString(m[1]!, { throwOnError: true, strict: 'error' });
      else if (Array.isArray(v)) v.forEach(walk);
      else if (v && typeof v === 'object') Object.values(v).forEach(walk);
    };
    walk(q);
  }
});
test('ten attempts avoid repeats; uneven pools retain unseen alternatives', () => {
  let history: History = [];
  const seen = new Set<string>();
  for (let i = 0; i < 10; i++) {
    const chosen = selectQuestions(history, i + 1);
    assert.equal(chosen.length, 20);
    assert.equal(new Set(chosen.map((q) => q.family)).size, 20);
    assert.equal(
      chosen.reduce((s, q) => s + q.marks, 0),
      68,
    );
    for (const q of chosen) {
      assert.ok(!seen.has(q.id));
      seen.add(q.id);
      history.push({ id: q.id, seen: 1000 + i });
    }
  }
  assert.equal(seen.size, 200);
  const again = selectQuestions(history, 42);
  assert.deepEqual(
    again.map((q) => q.slot),
    blueprint.map((b) => b.slot),
  );
  for (const q of again) {
    const unseen = bank.some(
      (item) => item.slot === q.slot && !seen.has(item.id),
    );
    assert.equal(seen.has(q.id), !unseen);
    if (!unseen) assert.equal(history.find((h) => h.id === q.id)!.seen, 1000);
  }
});
test('family recency outranks unseen numerical siblings and malformed empty slots fail closed', () => {
  const source = structuredClone(bank);
  const first = source.find((q) => q.slot === 'logique-1')!;
  source.find((q) => q.slot === 'logique-1' && q.id !== first.id)!.family =
    first.family;
  assert.notEqual(
    selectQuestions([{ id: first.id, seen: Date.now() }], 99, source)[0]!
      .family,
    first.family,
  );
  assert.throws(() =>
    selectQuestions(
      [],
      1,
      source.filter((q) => q.slot !== 'information-3'),
    ),
  );
});
test('projected papers omit all solution data, and seed/order/version survive reconstruction', () => {
  for (let seed = 0; seed < 12; seed++) {
    const paper = projectPaper(selectQuestions([], seed), seed, 1000);
    assert.ok(validStoredPaper(paper));
    assert.deepEqual(
      reconstruct(paper.ids, paper.seed, paper.startedAt),
      paper,
    );
    assert.equal(paper.deadline - paper.startedAt, DURATION_MS);
    const serialized = JSON.stringify(paper);
    for (const key of [
      'answer',
      'explanation',
      'feedback',
      'rubric',
      'verification',
      'pitfall',
    ])
      assert.ok(!serialized.includes(`"${key}"`));
    const answers = perfect(paper.ids);
    const parsed = parseResponses(paper, answers);
    assert.ok(parsed);
    assert.deepEqual(parsed, answers);
    const result = grade(paper, parsed);
    assert.equal(result.automatic, 30);
    assert.equal(result.automaticMaximum, 30);
    assert.equal(result.manualMaximum, 38);
    assert.equal(result.marks.filter((m) => m.earned === null).length, 8);
  }
  const orders = new Set(
    Array.from({ length: 10 }, (_, seed) =>
      projectPaper([bank.find((q) => q.type === 'single')!], seed, 1000)
        .questions[0]!.options!.map((o) => o.id)
        .join(''),
    ),
  );
  assert.ok(orders.size > 1);
});
test('paper and response contracts reject substitutions, duplicates, extra fields and invalid formats', () => {
  const paper = projectPaper(selectQuestions([], 1), 1, 1000);
  assert.equal(reconstruct([...paper.ids].reverse(), 1, 1000), null);
  assert.equal(reconstruct(paper.ids, NaN, 1000), null);
  assert.equal(reconstruct(paper.ids, 1, Date.now() + 120000), null);
  assert.equal(
    reconstruct(
      paper.ids.map(() => paper.ids[0]),
      1,
      1000,
    ),
    null,
  );
  assert.equal(validStoredPaper({ ...paper, version: 99 }), false);
  assert.equal(validStoredPaper({ ...paper, deadline: 123 }), false);
  assert.equal(parseResponses(paper, { foreign: ['a'] }), null);
  assert.equal(parseHistory([{ id: 'x', seen: Infinity }]), null);
  assert.equal(
    parseHistory(Array.from({ length: 213 }, () => ({ id: 'x', seen: 1000 }))),
    null,
  );
  const numeric = paper.questions.find((q) => q.type === 'numeric')!;
  assert.equal(parseResponses(paper, { [numeric.id]: { foreign: '1' } }), null);
  assert.equal(
    parseResponses(paper, { [numeric.id]: { a: '1'.repeat(65) } }),
    null,
  );
  const choice = paper.questions.find((q) => q.type === 'single')!;
  assert.equal(parseResponses(paper, { [choice.id]: ['a', 'a'] }), null);
  const written = paper.questions.find((q) => q.type === 'written')!;
  assert.equal(parseResponses(paper, { [written.id]: 'x'.repeat(2001) }), null);
  assert.equal(completed(paper, {}, written.id), false);
  assert.equal(
    completed(paper, { [written.id]: 'sur papier' }, written.id),
    true,
  );
});
test('exact fractions, rounded entropy, partial numeric marks and multiple selections have distinct contracts', () => {
  const chosen = selectQuestions([], 11);
  const entropy = bank.find((q) => q.family === 'entropie-non-dyadique')!;
  const numeric = bank.find((q) => q.family === 'fractions-somme')!;
  const multi = bank.find((q) => q.family === 'ensembles-nombres')!;
  const paper = projectPaper([entropy, numeric, multi], 5, 1000);
  const responses: Responses = {
    [entropy.id]: { a: '0,811', b: '2' },
    [numeric.id]: { a: '34/48' },
    [multi.id]: multi.type === 'multi' ? [multi.answer[0]!] : [],
  };
  const result = grade(paper, responses);
  assert.equal(result.marks[0]!.earned, 2);
  assert.equal(result.marks[1]!.earned, 2);
  assert.equal(result.marks[2]!.earned, 0);
  responses[entropy.id] = { a: '0.82', b: '2' };
  assert.equal(grade(paper, responses).marks[0]!.earned, 1);
  responses[numeric.id] = { a: '0.7083' };
  assert.equal(grade(paper, responses).marks[1]!.earned, 0);
  responses[entropy.id] = { a: 'NaN', b: '1/0' };
  assert.equal(grade(paper, responses).marks[0]!.earned, 0);
});
test('all Boolean table keys agree with independent enumeration', () => {
  const formulas: Record<string, (p: boolean, q: boolean) => boolean> = {
    'table-implication': (p, q) => !p || q,
    'table-exclusive': (p, q) => p !== q,
    'table-negation-conjonction': (p, q) => !(p && q),
    'table-biconditionnelle': (p, q) => p === q,
  };
  for (const [family, fn] of Object.entries(formulas)) {
    const q = bank.find((q) => q.family === family)!;
    assert.equal(q.type, 'numeric');
    if (q.type !== 'numeric') continue;
    const expected = [
      [true, true],
      [true, false],
      [false, true],
      [false, false],
    ].map(([p, q]) => Number(fn(p!, q!)));
    assert.deepEqual(
      q.fields.map((f) => Number(f.answer)),
      expected,
    );
  }
});
test('every derivative key agrees with finite differences at its actual evaluation points', () => {
  const specs: [string, (x: number) => number, number[]][] = [
    ['derivee-polynome', (x) => 2 * x ** 3 - 3 * x * x + 4 * x - 7, [0, 1, 2]],
    ['derivee-quotient', (x) => (3 * x + 1) / (x - 2), [0, 3]],
    ['derivee-produit', (x) => (x * x + 1) * Math.exp(x), [0, 1]],
    ['derivee-racine', Math.sqrt, [4, 9]],
    ['derivee-inverse', (x) => 1 / (x * x), [1, -2]],
    ['derivee-logarithme', (x) => Math.log(x) + 2 * x, [1, 2]],
    ['derivee-exponentielle-composee', (x) => Math.exp(3 * x), [0]],
    ['derivee-composition-polynome', (x) => (2 * x - 1) ** 3, [0, 1]],
    [
      'derivee-affine-combinaison',
      (x) => (x * x) / 2 - (3 * x) / 4 + 9,
      [0, 2],
    ],
    ['derivee-log-compose', (x) => Math.log(2 * x + 1), [0, 1]],
  ];
  const num = (s: string) => {
    const [a, b] = s.split('/').map(Number);
    return a! / (b ?? 1);
  };
  for (const [family, fn, points] of specs) {
    const q = bank.find((q) => q.family === family)!;
    if (q.type !== 'numeric') assert.fail();
    for (const [i, x] of points.entries()) {
      let expected = num(q.fields[i]!.answer);
      if (family === 'derivee-polynome')
        expected =
          num(q.fields[0]!.answer) * x * x +
          num(q.fields[1]!.answer) * x +
          num(q.fields[2]!.answer);
      if (family === 'derivee-produit' && i === 1) expected *= Math.E;
      const h = 1e-5;
      assert.ok(
        Math.abs((fn(x + h) - fn(x - h)) / (2 * h) - expected) < 1e-5,
        `${family} at ${x}`,
      );
    }
  }
});
test('entropy keys and all Huffman exemplar codes independently match Shannon and optimal merge costs', () => {
  const probability: Record<string, number[]> = {
    'entropie-uniforme': Array(8).fill(1 / 8),
    'entropie-dyadique': [0.5, 0.25, 0.125, 0.125],
    'entropie-proba-manquante': [0.5, 0.25, 0.25],
    'entropie-effectifs': [0.5, 0.25, 0.25],
    'entropie-symbole-impossible': [0.5, 0.5, 0],
    'entropie-source-certaine': [1, 0, 0],
    'entropie-non-dyadique': [0.25, 0.75],
    'entropie-maximale': [0.25, 0.25, 0.25, 0.25],
    'entropie-permutation': [0.25, 0.5, 0.25],
    'entropie-borne-code': [0.5, 0.25, 0.125, 0.125],
  };
  for (const [family, ps] of Object.entries(probability)) {
    const q = bank.find((q) => q.family === family)!;
    if (q.type !== 'numeric') assert.fail();
    const field = q.fields[family === 'entropie-proba-manquante' ? 1 : 0]!;
    const [n, d] = field.answer.split('/').map(Number);
    const value = n! / (d ?? 1);
    const h = -ps.reduce((s, p) => s + (p ? p * Math.log2(p) : 0), 0);
    assert.ok(Math.abs(value - h) < 1e-6, family);
  }
  for (const q of bank.filter(
    (q) => q.slot === 'information-3' && q.type === 'written',
  )) {
    const weights = [...q.prompt.split('.')[0]!.matchAll(/([A-Z]):(\d+)/g)].map(
      (m) => ({
        symbol: m[1]!,
        weight: Number(m[2]),
      }),
    );
    const codes = new Map(
      [
        ...q.explanation.split('Les poids')[0]!.matchAll(/([A-Z]):([01]+)/g),
      ].map((m) => [m[1]!, m[2]!]),
    );
    assert.equal(codes.size, weights.length, q.id);
    for (const [a, ca] of codes)
      for (const [b, cb] of codes) if (a !== b) assert.ok(!cb.startsWith(ca));
    const cost = weights.reduce(
      (s, w) => s + w.weight * codes.get(w.symbol)!.length,
      0,
    );
    const queue = weights.map((w) => w.weight);
    let optimum = 0;
    while (queue.length > 1) {
      queue.sort((a, b) => a - b);
      const sum = queue.shift()! + queue.shift()!;
      optimum += sum;
      queue.push(sum);
    }
    assert.equal(cost, optimum, q.id);
    const total = weights.reduce((s, w) => s + w.weight, 0);
    const h = -weights.reduce((s, w) => {
      const p = w.weight / total;
      return s + p * Math.log2(p);
    }, 0);
    assert.ok(h <= cost / total + 1e-12 && cost / total < h + 1, q.id);
  }
});
test('final routes use existing private auth/no-store policy and preserve the login return destination', () => {
  for (const path of [
    '/fr/training-exams/final/',
    '/en/training-exams/final/',
    '/api/training-exams/final/',
  ])
    assert.ok(authRoute(path));
  assert.equal(
    safeReturn('/fr/training-exams/final/', 'fr'),
    '/fr/training-exams/final/',
  );
  assert.equal(authRoute('/api/training-exams/final/other/'), false);
  assert.equal(BANK_VERSION, 3);
  assert.equal(Object.keys(topics).length, 6);
});

test('remaining numeric keys agree with independent arithmetic across every topic', () => {
  const values: Record<string, number[]> = {
    'denombrement-valuations': [2 ** 3, 2 ** 2 - 1],
    'compter-contre-exemples': [3],
    'evaluer-priorites': [
      Number(!false || (true && false)),
      Number((!false || true) && false),
    ],
    'coherence-contraintes': [2, 0],
    'cardinal-operations': [0, 1, new Set([0, 2, 4, 2, 3]).size],
    'decomposition-shannon-booleenne': [4, 0],
    'priorite-signe': [-(3 ** 2) + 2 * (5 - 1), (-3) ** 2 + 2 * (5 - 1)],
    'fractions-somme': [5 / 6 - 3 / 8 + 1 / 4],
    'fractions-division': [7 / 10 / (-14 / 15)],
    'puissances-negatives': [2 ** -3, 3 ** 4 / 3 ** 2],
    'racine-valeur-absolue': [Math.sqrt((-5) ** 2), -Math.sqrt(25)],
    'evaluer-factorise': [(-2 - 3) * (2 * -2 + 1), 2 * (-2) ** 2 - 5 * -2 - 3],
    'somme-indice': [[1, 2, 3, 4].reduce((s, k) => s + 2 * k - 1, 0), 4],
    'moyenne-ponderee': [(2 * 3 + 4 * 6) / 6],
    'distance-plan': [Math.hypot(3, 4), 3 ** 2 + 4 ** 2],
    'representation-binaire': [parseInt('10110', 2), 2 ** 5, 3 / 4 - 1 / 8],
    'pente-deux-points': [(-1 - 5) / (4 - -2), 5 - ((-1 - 5) / (4 - -2)) * -2],
    'point-pente': [-4 - (3 / 2) * 2, (3 / 2) * 6 - 7],
    'cartesienne-vers-affine': [-3 / 2, 8 / 2],
    'intercepts-axes': [12 / 4, 12 / -3],
    'accroissement-signe': [1 - 7, (-2 / 3) * (1 - 7)],
    'intersection-affines': [(6 + 3) / (2 + 1), 2 * ((6 + 3) / (2 + 1)) - 3],
    horizontale: [0, -3],
    'pixel-aller': [320 + 40 * -2, 240 - 40 * 3],
    'pixel-retour': [(350 - 300) / 20, (200 - 275) / 50],
    'parallele-point': [-4, 2 - -4 * -1],
    'expo-produit': [2 + 3, Math.exp(0)],
    'expo-quotient': [4 - 1, 2 - -1],
    'expo-puissance': [-2 * 3 + 1, Math.exp(0)],
    'expo-equation-meme-base': [(3 + 1) / 2, 3 ** (2 - 1)],
    'expo-equation-inverse': [(-3 - 1) / 2, -3],
    'expo-decroit': [(1 / 2) ** -2, (1 / 2) ** 3],
    'expo-initiale-taux': [12 * 2 ** 0, Math.log2(96 / 12)],
    'expo-bases-compatibles': [6, 2 ** 6],
    'expo-negatif-constant': [2 * Math.exp(0) - 5, 0],
    'expo-transforme-log': [Math.exp(Math.log(2 ** 3)), Math.log(Math.exp(-4))],
  };
  for (const [family, expected] of Object.entries(values)) {
    const q = bank.find((q) => q.family === family)!;
    if (q.type !== 'numeric') assert.fail(family);
    assert.equal(q.fields.length, expected.length, family);
    q.fields.forEach((f, i) => {
      const [n, d] = f.answer.split('/').map(Number);
      assert.ok(
        Math.abs(n! / (d ?? 1) - expected[i]!) < 1e-9,
        `${family} field ${i}`,
      );
    });
  }
  const covered = bank.filter(
    (q) =>
      q.type === 'numeric' &&
      (q.family in values ||
        q.slot === 'fonctions-2' ||
        q.slot === 'information-1' ||
        q.family.startsWith('table-')),
  );
  assert.equal(covered.length, 60);
});

test('every regression model agrees with raw-moment least squares and centered residual identities', () => {
  for (const q of bank.filter((q) => q.slot === 'droites-3')) {
    const points = [...q.prompt.matchAll(/\((-?\d+),(-?\d+)\)/g)].map(
      (m) => [Number(m[1]), Number(m[2])] as const,
    );
    assert.ok(points.length >= 3);
    const n = points.length,
      sx = points.reduce((s, p) => s + p[0], 0),
      sy = points.reduce((s, p) => s + p[1], 0);
    const sxx = points.reduce((s, p) => s + p[0] ** 2, 0),
      sxy = points.reduce((s, p) => s + p[0] * p[1], 0);
    const m = (n * sxy - sx * sy) / (n * sxx - sx * sx),
      b = (sy - m * sx) / n;
    const parse = (v: string) => {
      const [a, d] = v.split('/').map(Number);
      return a! / (d ?? 1);
    };
    const storedM = q.explanation.match(/\$m=([^$]+)\$/)![1]!,
      storedB = q.explanation.match(/\$b=([^$]+)\$/)![1]!;
    assert.ok(Math.abs(m - parse(storedM)) < 1e-10, q.id);
    assert.ok(Math.abs(b - parse(storedB)) < 1e-10, q.id);
    assert.ok(
      Math.abs(points.reduce((s, [x, y]) => s + y - m * x - b, 0)) < 1e-10,
    );
    assert.ok(
      Math.abs(points.reduce((s, [x, y]) => s + x * (y - m * x - b), 0)) <
        1e-10,
    );
  }
});

test('v2 preserves all v1 questions and v1 resumes with original blueprint, timer and marks', () => {
  assert.deepEqual(bank.slice(0, 180), legacyBank);
  const old = projectPaper(selectQuestions([], 7, legacyBank, 1), 7, 1000, 1);
  assert.equal(old.version, 1);
  assert.equal(old.questions.length, legacyBlueprint.length);
  assert.equal(old.deadline - old.startedAt, 120 * 60 * 1000);
  assert.ok(validStoredPaper(old));
  assert.deepEqual(reconstruct(old.ids, old.seed, old.startedAt, 1), old);
  assert.equal(reconstruct(old.ids, old.seed, old.startedAt, 2), null);
  const result = grade(old, perfect(old.ids));
  assert.equal(result.version, 1);
  assert.equal(result.automatic, 27);
  assert.equal(result.manualMaximum, 33);
  assert.equal(result.automaticMaximum + result.manualMaximum, 60);
  const current = projectPaper(selectQuestions([], 7), 7, 1000);
  assert.equal(
    reconstruct(current.ids, current.seed, current.startedAt, 1),
    null,
  );
  assert.equal(
    reconstruct(current.ids, current.seed, current.startedAt, 99),
    null,
  );
  assert.equal(validStoredPaper({ ...old, version: 2 }), false);
});

test('new slots guarantee numerical and written advanced material, all eight lesson objectives occur across ten fresh papers', () => {
  const history: History = [];
  const lessons = new Set<string>();
  for (let i = 0; i < 10; i++) {
    const paper = selectQuestions(history, i + 100);
    const advanced = paper.filter(
      (q) => q.slot === 'information-4' || q.slot === 'information-5',
    );
    assert.deepEqual(
      advanced.map((q) => q.type),
      ['numeric', 'written'],
    );
    for (const q of advanced) lessons.add(q.lessonId);
    for (const q of paper) history.push({ id: q.id, seen: 1000 + i });
  }
  assert.deepEqual([...lessons].sort(), [
    'L50',
    'L51',
    'L52',
    'L53',
    'L54',
    'L55',
    'L56',
    'L57',
  ]);
});

test('advanced numerical keys agree with independent computation and LZW traces round trip', () => {
  const encode = (text: string) => {
    const dictionary = new Map([
      ['A', 1],
      ['B', 2],
    ]);
    const out: number[] = [];
    let word = text[0]!;
    for (const c of text.slice(1)) {
      if (dictionary.has(word + c)) word += c;
      else {
        out.push(dictionary.get(word)!);
        dictionary.set(word + c, dictionary.size + 1);
        word = c;
      }
    }
    out.push(dictionary.get(word)!);
    return { out, dictionary };
  };
  const decode = (codes: number[]) => {
    const dictionary = new Map([
      [1, 'A'],
      [2, 'B'],
    ]);
    let word = dictionary.get(codes[0]!)!;
    let text = word;
    for (const k of codes.slice(1)) {
      const next =
        dictionary.get(k) ??
        (k === dictionary.size + 1 ? word + word[0] : undefined);
      assert.ok(next);
      dictionary.set(dictionary.size + 1, word + next[0]);
      text += next;
      word = next;
    }
    return { text, dictionary };
  };
  const first = encode('AABABAAB');
  const second = decode([1, 2, 3, 4]);
  const expected = [
    [8 + 4 * 2 + 3 * 3 + 3, 28 / 16, 3],
    [2 ** -1 + 2 * 2 ** -3, 8 * (1 - (2 ** -1 + 2 * 2 ** -3))],
    [2, 4 * 2 ** -2],
    [
      -(0.5 * Math.log2(0.5) + 2 * 0.25 * Math.log2(0.25)),
      -(0.5 * Math.log2(0.25) + 0.25 * Math.log2(0.5) + 0.25 * Math.log2(0.25)),
      0.25,
    ],
    [
      2 * 2 ** -2 + 2 * 2 ** -3,
      2 ** -2 / (2 * 2 ** -2 + 2 * 2 ** -3),
      0.5 * 2 + 0.25 * 2 + 0.125 * 3 + 0.125 * 3,
    ],
    [0.75 ** 2 * 0.25, 0.25 ** 3, 2 ** 3],
    [8 * 1.25, 1.25 + 1 / 8],
    [first.out.length, first.out.at(-1), first.dictionary.size - 2],
    [second.text.length, second.dictionary.size - 2, second.dictionary.size],
    [15 * 5, 48 * Math.ceil(Math.log2(7)), 48 * 3 - 15 * 5],
  ];
  for (const [i, values] of expected.entries()) {
    const item = bank.find(
      (q) => q.id === `FINAL-information-4-${String(i + 1).padStart(2, '0')}`,
    )!;
    assert.equal(item.type, 'numeric');
    if (item.type !== 'numeric') assert.fail();
    assert.equal(item.fields.length, values.length);
    for (const [j, f] of item.fields.entries()) {
      const [a, b] = f.answer.split('/').map(Number);
      assert.ok(Math.abs(a! / (b ?? 1) - values[j]!) < 1e-12, item.id);
    }
  }
  assert.deepEqual(encode(second.text).out, [1, 2, 3, 4]);
  assert.equal(decode(first.out).text, 'AABABAAB');
  assert.deepEqual(encode('ABBABBABA').out, [1, 2, 2, 3, 5, 5]);
  assert.equal(decode([1, 2, 2, 3, 5, 5]).text, 'ABBABBABA');
  assert.equal(decode([1, 2, 3, 3, 2]).text, 'ABABABB');
  assert.equal(decode([2, 3, 4]).text, 'BBBBBB');
  assert.throws(() => decode([2, 3, 5]));
});

test('v3 extends immutable v2 and directly maps every published lesson', () => {
  assert.deepEqual(bank.slice(0, 200), v2Bank);
  assert.deepEqual(
    [...new Set(bank.map((q) => q.lessonId))].sort(),
    Array.from({ length: 57 }, (_, i) => 'L' + String(i + 1).padStart(2, '0')),
  );
  const previous = projectPaper(selectQuestions([], 1, v2Bank, 2), 1, 1000, 2);
  assert.ok(validStoredPaper(previous));
  assert.deepEqual(
    reconstruct(previous.ids, previous.seed, previous.startedAt, 2),
    previous,
  );
  assert.equal(grade(previous, perfect(previous.ids)).automaticMaximum, 30);
  assert.equal(grade(previous, perfect(previous.ids)).manualMaximum, 38);
  const added = bank.find((q) => q.family === 'assertions-classer')!;
  const current = projectPaper(
    [added, ...selectQuestions([], 1).slice(1)],
    1,
    1000,
  );
  assert.ok(reconstruct(current.ids, current.seed, current.startedAt, 3));
  assert.equal(
    reconstruct(current.ids, current.seed, current.startedAt, 2),
    null,
  );
  const history: History = v2Bank.map((q) => ({ id: q.id, seen: 1000 }));
  const next = selectQuestions(history, 7);
  for (const slot of ['logique-1', 'logique-3', 'droites-2', 'information-2']) {
    assert.ok(
      !v2Bank.some((q) => q.id === next.find((q) => q.slot === slot)!.id),
    );
  }
  // The largest slot has 17 alternatives; complete history exposes every
  // item by the seventeenth paper, with repeats only in exhausted slots.
  const seen = new Set<string>();
  const fresh = new Map<string, number>();
  for (let i = 0; i < 17; i++) {
    const history = [...fresh].map(([id, seen]) => ({ id, seen }));
    assert.ok(parseHistory(history));
    const questions = selectQuestions(history, i + 1);
    const paper = projectPaper(questions, i + 1, 1000);
    const restored = reconstruct(paper.ids, paper.seed, paper.startedAt);
    assert.deepEqual(restored, paper);
    const result = grade(paper, perfect(paper.ids));
    assert.equal(result.automatic, 30);
    assert.equal(result.manualMaximum, 38);
    for (const q of questions) {
      seen.add(q.id);
      fresh.set(q.id, 1000 + i);
    }
  }
  assert.equal(fresh.size, 212);
  assert.equal(seen.size, 212);
});

test('new worked examples agree with independent finite computations', () => {
  const values = Array.from({ length: 8 }, (_, n) => n);
  const a = values.filter((n) => n % 2 === 0);
  const b = values.filter((n) => n * n < 10);
  assert.deepEqual(a, [0, 2, 4, 6]);
  assert.deepEqual(b, [0, 1, 2, 3]);
  assert.deepEqual(
    values.filter((n) => !a.includes(n) && !b.includes(n)),
    [5, 7],
  );
  for (const x of [false, true])
    for (const y of [false, true])
      for (const z of [false, true]) {
        const f = (!x && y && !z) || (!x && y && z) || (x && y && z);
        assert.equal(f, y && (!x || z));
        assert.equal(f, !(!y || !(!x || z)));
      }
  let y = 0;
  const decisions = [];
  const pixels = [[0, 0]];
  for (let x = 0; x < 4; x++) {
    const d = 4 * (x + 1) - 4 * (2 * y + 1);
    decisions.push(d);
    if (d > 0) y++;
    pixels.push([x + 1, y]);
  }
  assert.deepEqual(decisions, [0, 4, 0, 4]);
  assert.deepEqual(pixels, [
    [0, 0],
    [1, 0],
    [2, 1],
    [3, 1],
    [4, 2],
  ]);
  const points = [[0, 0], [1, 3], [2, 0]] as const;
  const losses = [(_x: number) => 1, (x: number) => x].map((predict) =>
    points.reduce(
      (sum, [x, observed]) => sum + (observed - predict(x)) ** 2,
      0,
    ),
  );
  assert.deepEqual(losses, [6, 8]);
  const probability = bank.find(
    (q) => q.family === 'probabilite-source-validation',
  )!;
  assert.equal(probability.type, 'single');
  if (probability.type !== 'single') assert.fail();
  assert.deepEqual(probability.answer, ['a']);
  assert.ok(Math.abs(9 / 18 + 6 / 18 + 3 / 18 - 1) < 1e-12);
});
