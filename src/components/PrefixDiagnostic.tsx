import { useId, useRef, useState } from 'react';
import { isPrefixFree, type Code } from '../lib/information-labs';
import {
  checkClassification,
  checkInsertion,
  checkWitness,
  classification,
  construction,
} from '../lib/l45-prefix-diagnostic';
import '../styles/prefix-diagnostic.css';

type Locale = 'fr' | 'en';

function PrefixTree({ code, locale }: { code: Code; locale: Locale }) {
  const paths = new Set(['']);
  for (const word of Object.values(code))
    for (let n = 1; n <= word.length; n++) paths.add(word.slice(0, n));
  const position = (path: string) => ({
    x: ((parseInt(path || '0', 2) + 0.5) * 320) / 2 ** path.length,
    y: 22 + path.length * 52,
  });
  return (
    <figure className="info-figure">
      <svg
        viewBox="0 0 320 205"
        role="img"
        aria-label={
          locale === 'fr'
            ? 'Arbre des chemins binaires validés'
            : 'Tree of accepted binary paths'
        }
      >
        {[...paths].filter(Boolean).map((path) => {
          const a = position(path.slice(0, -1));
          const b = position(path);
          return (
            <g key={path}>
              <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="currentColor" />
              <text
                x={(a.x + b.x) / 2}
                y={(a.y + b.y) / 2 - 5}
                textAnchor="middle"
              >
                {path.at(-1)}
              </text>
            </g>
          );
        })}
        {[...paths].map((path) => {
          const p = position(path);
          const leaf = Object.entries(code).find(([, w]) => w === path);
          return (
            <g key={path}>
              <circle
                cx={p.x}
                cy={p.y}
                r={leaf ? 12 : 5}
                fill={leaf ? 'var(--paper)' : 'currentColor'}
                stroke="currentColor"
              />
              {leaf && (
                <text x={p.x} y={p.y + 6} textAnchor="middle">
                  {leaf[0]}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <figcaption>
        {locale === 'fr'
          ? '0 à gauche, 1 à droite. Un symbole validé occupe une feuille.'
          : '0 left, 1 right. An accepted symbol occupies a leaf.'}
      </figcaption>
    </figure>
  );
}

export default function PrefixDiagnostic({ locale }: { locale: Locale }) {
  const t = (fr: string, en: string) => (locale === 'fr' ? fr : en);
  const id = useId();
  const field = useRef<HTMLInputElement>(null);
  const select = useRef<HTMLSelectElement>(null);
  const [mode, setMode] = useState(0);
  const [accepted, setAccepted] = useState<Code>({});
  const [stage, setStage] = useState(0);
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState('');
  const [invalid, setInvalid] = useState(false);
  const [assisted, setAssisted] = useState(false);
  const [hint, setHint] = useState(false);

  const building = mode === 0;
  const task = classification[mode - 1];
  const next = construction[stage];
  const done = building ? !next : stage === 3;
  const phase =
    stage === 0
      ? 'prefix'
      : stage === 1
        ? 'unique'
        : task?.unique
          ? 'proof'
          : 'witness';
  const code = building ? accepted : task!.code;
  const typed = building || phase === 'witness';
  const prompt = building
    ? t('Mot code pour ', 'Codeword for ') + (next?.symbol ?? '')
    : phase === 'prefix'
      ? t('Ce code est-il préfixe ?', 'Is this code prefix-free?')
      : phase === 'unique'
        ? t('Est-il à décodage unique ?', 'Is it uniquely decodable?')
        : phase === 'witness'
          ? t('Deux messages distincts : u / v', 'Two distinct messages: u / v')
          : t(
              'Quel argument vaut pour tous les messages ?',
              'Which argument applies to every message?',
            );
  const hintText = building
    ? t(
        'Suivez le chemin depuis la racine. Une feuille déjà occupée ne peut être traversée ni réutilisée.',
        'Follow the path from the root. An occupied leaf cannot be crossed or reused.',
      )
    : phase === 'prefix'
      ? t(
          'Comparez chaque paire de mots codes, dans les deux sens.',
          'Compare every pair of codewords in both directions.',
        )
      : phase === 'unique'
        ? t(
            'Un préfixe commun ne suffit pas à démontrer une collision de messages.',
            'A shared prefix alone does not establish a message collision.',
          )
        : phase === 'witness'
          ? t(
              'Encodez les deux messages entièrement et comparez les suites de bits.',
              'Encode both complete messages and compare their bit strings.',
            )
          : t(
              'Cherchez une règle de découpe qui ne dépend pas d’un seul exemple.',
              'Find a parsing rule that does not depend on a single example.',
            );

  function reset(value: number) {
    setMode(value);
    setAccepted({});
    setStage(0);
    setAnswer('');
    setFeedback('');
    setInvalid(false);
    setAssisted(false);
    setHint(false);
  }

  function reject(message: string) {
    setFeedback(message);
    setInvalid(true);
    setAssisted(true);
    (field.current ?? select.current)?.focus();
  }

  function check() {
    if (done) return;
    if (building && next) {
      const result = checkInsertion(accepted, next.length, answer);
      if (!result.ok) {
        const previous = result.symbol + ' → ' + result.word;
        const messages = {
          format: t(
            'Utilisez uniquement des bits 0 et 1.',
            'Use only bits 0 and 1.',
          ),
          length: t(
            'Respectez la longueur demandée.',
            'Use the requested length.',
          ),
          duplicate:
            t('Feuille déjà occupée : ', 'Leaf already occupied: ') + previous,
          ancestor:
            t(
              'Le chemin traverse une feuille occupée : ',
              'The path crosses an occupied leaf: ',
            ) + previous,
          descendant:
            t(
              'Ce chemin deviendrait le préfixe de ',
              'This path would become the prefix of ',
            ) + previous,
        };
        reject(messages[result.reason]);
        return;
      }
      setAccepted((old) => ({ ...old, [next.symbol]: answer.trim() }));
    } else if (!checkClassification(mode - 1, phase, answer)) {
      if (phase === 'witness') {
        const result = checkWitness(code, answer);
        if (result === 'format') {
          reject(
            t(
              'Saisissez deux mots de 1 à 12 symboles x, y, z séparés par /.',
              'Enter two words of 1–12 symbols x, y, z separated by /.',
            ),
          );
          return;
        }
        if (result === 'same-message') {
          reject(
            t(
              'Les deux messages doivent être distincts.',
              'The two messages must be distinct.',
            ),
          );
          return;
        }
      }
      reject(hintText);
      return;
    }
    setStage((old) => old + 1);
    setAnswer('');
    setFeedback(t('Étape correcte.', 'Correct step.'));
    setInvalid(false);
    setHint(false);
    (field.current ?? select.current)?.focus();
  }

  return (
    <section
      className="info-lab prefix-diagnostic"
      data-prefix-diagnostic
      aria-labelledby={id}
    >
      <p id={id}>
        <strong>
          {t(
            'Atelier : construire et diagnostiquer un code préfixe',
            'Workshop: build and diagnose a prefix code',
          )}
        </strong>
      </p>
      <div className="info-controls">
        <label htmlFor={id + '-mode'}>{t('Défi', 'Challenge')}</label>
        <select
          id={id + '-mode'}
          value={mode}
          onChange={(e) => reset(Number(e.currentTarget.value))}
        >
          <option value="0">{t('Construire un arbre', 'Build a tree')}</option>
          {classification.map((item, i) => (
            <option key={item.id} value={i + 1}>
              {t('Analyser le code', 'Analyse code')} {i + 1}
            </option>
          ))}
        </select>
        <p>
          {t('Étapes validées', 'Validated steps')} : {stage}/
          {building ? construction.length : 3}
        </p>
        <div className="info-words">
          {Object.entries(code).map(([s, w]) => (
            <code key={s}>
              {s} → {w}
            </code>
          ))}
        </div>
        {building && <PrefixTree code={accepted} locale={locale} />}
        {!done && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              check();
            }}
          >
            <label htmlFor={id + '-answer'}>{prompt}</label>
            {building && (
              <p>
                {t('Longueur imposée : ', 'Required length: ')}
                {next!.length}
              </p>
            )}
            {typed ? (
              <input
                id={id + '-answer'}
                ref={field}
                value={answer}
                maxLength={30}
                autoComplete="off"
                spellCheck={false}
                aria-invalid={invalid}
                aria-describedby={id + '-feedback'}
                onChange={(e) => {
                  setAnswer(e.currentTarget.value);
                  setInvalid(false);
                  setFeedback('');
                }}
              />
            ) : (
              <select
                id={id + '-answer'}
                ref={select}
                value={answer}
                aria-invalid={invalid}
                aria-describedby={id + '-feedback'}
                onChange={(e) => {
                  setAnswer(e.currentTarget.value);
                  setInvalid(false);
                  setFeedback('');
                }}
              >
                <option value="">{t('Choisir…', 'Choose…')}</option>
                {phase === 'proof' ? (
                  <>
                    <option value="sample">
                      {t('Un mot a un décodage.', 'One word has one decoding.')}
                    </option>
                    <option value="ones">
                      {t(
                        'Chaque 1 marque un début ; compter les 0 jusqu’au prochain 1 ou à la fin.',
                        'Every 1 marks a start; count zeros until the next 1 or the end.',
                      )}
                    </option>
                    <option value="leaves">
                      {t(
                        'Chaque feuille termine un mot sans autre mot plus long qui commence ainsi.',
                        'Each leaf ends a word without a longer word starting with it.',
                      )}
                    </option>
                  </>
                ) : (
                  <>
                    <option value="yes">{t('Oui', 'Yes')}</option>
                    <option value="no">{t('Non', 'No')}</option>
                  </>
                )}
              </select>
            )}
            <div className="info-actions">
              <button type="submit" disabled={!answer.trim()}>
                {t('Vérifier cette étape', 'Check this step')}
              </button>
              <button
                type="button"
                aria-expanded={hint}
                aria-controls={id + '-hint'}
                onClick={() => {
                  setHint(!hint);
                  setAssisted(true);
                }}
              >
                {t('Indice', 'Hint')}
              </button>
            </div>
            <p id={id + '-hint'} hidden={!hint}>
              {hintText}
            </p>
          </form>
        )}
        <p id={id + '-feedback'} role="status" aria-atomic="true">
          {invalid ? t('À revoir : ', 'Try again: ') : ''}
          {feedback}
        </p>
        {done && (
          <div data-prefix-complete>
            <p>
              {building
                ? t(
                    'Toutes les feuilles sont distinctes et aucune ne précède une autre. Le code est préfixe.',
                    'All leaves are distinct and none is an ancestor of another. The code is prefix-free.',
                  )
                : t('Préfixe : ', 'Prefix-free: ') +
                  (isPrefixFree(code) ? t('oui', 'yes') : t('non', 'no')) +
                  ' · ' +
                  t('Décodage unique : ', 'Unique decoding: ') +
                  (task!.unique ? t('oui', 'yes') : t('non', 'no'))}
            </p>
            {!building && !task!.unique && <p>c(z) = 100 = c(yx)</p>}
            {!building && task!.proof === 'ones' && (
              <p>
                {t(
                  'Chaque 1 commence un bloc ; le nombre de 0 jusqu’au prochain 1 ou à la fin détermine le symbole.',
                  'Every 1 begins a block; the number of zeros until the next 1 or the end determines the symbol.',
                )}
              </p>
            )}
            {!building && task!.proof === 'leaves' && (
              <p>
                {t(
                  'Chaque premier mot code est déterminé sans choix concurrent. Répétez sur le suffixe.',
                  'Each first codeword is determined without a competing choice. Repeat on the suffix.',
                )}
              </p>
            )}
            <p>
              {t(
                'Sur papier, expliquez pourquoi la collision ou la règle de découpe prouve votre conclusion. Le choix d’un argument n’évalue pas une preuve rédigée.',
                'On paper, explain why the collision or parsing rule proves your conclusion. Selecting an argument does not assess a written proof.',
              )}
            </p>
            <p>
              {assisted
                ? t(
                    'Parcours avec aide ou nouvelle tentative.',
                    'Path with help or a retry.',
                  )
                : t(
                    'Parcours sans indice ni erreur soumise.',
                    'Path without hints or submitted errors.',
                  )}
            </p>
          </div>
        )}
        <div className="info-actions">
          <button type="button" onClick={() => reset(mode)}>
            {t('Recommencer ce défi', 'Restart this challenge')}
          </button>
        </div>
      </div>
      <p>
        {t(
          'Atelier public non noté, sans enregistrement de progression.',
          'Public ungraded workshop without saved progress.',
        )}
      </p>
    </section>
  );
}
