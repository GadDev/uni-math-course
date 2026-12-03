// Public, original lesson exercises only. Never import exam or practice answers.
type Localized = { fr: string; en: string };

type Criterion = {
  id: string;
  label: Localized;
  revision: Localized;
};

type Rubric = {
  lesson: string;
  id: string;
  source: string;
  prompt: Localized;
  criteria: Criterion[];
  example: Localized;
};

const copy = (fr: string, en: string): Localized => ({ fr, en });

function criterion(
  id: string,
  label: Localized,
  revision: Localized,
): Criterion {
  return { id, label, revision };
}

export const writtenProofRubrics: Rubric[] = [
  {
    lesson: 'L05',
    id: 'L05-WR-01',
    source: 'Logique_01.pdf, pp. 20–23; L05 §5, exercise 1',
    prompt: copy(
      'Sur ℕ, justifiez directement : si n est multiple de 8, alors n est multiple de 2. Identifiez les conditions nécessaire et suffisante, puis réfutez la réciproque.',
      'Over ℕ, justify directly: if n is a multiple of 8, then n is a multiple of 2. Identify the necessary and sufficient conditions, then refute the converse.',
    ),
    criteria: [
      criterion(
        'hypothesis',
        copy(
          'J’ai choisi n arbitraire dans ℕ et supposé 8 | n.',
          'I chose arbitrary n in ℕ and assumed 8 | n.',
        ),
        copy(
          'Ne supposez pas la conclusion et ne fixez pas un seul entier.',
          'Do not assume the conclusion or fix a single integer.',
        ),
      ),
      criterion(
        'direct',
        copy(
          'J’ai écrit n = 8k = 2(4k) avec k ∈ ℕ et justifié 2 | n.',
          'I wrote n = 8k = 2(4k) with k ∈ ℕ and justified 2 | n.',
        ),
        copy(
          'Utilisez la définition de la divisibilité et un entier témoin.',
          'Use the definition of divisibility and an integer witness.',
        ),
      ),
      criterion(
        'direction',
        copy(
          'J’ai identifié 8 | n comme suffisante et 2 | n comme nécessaire.',
          'I identified 8 | n as sufficient and 2 | n as necessary.',
        ),
        copy(
          'Relisez l’implication dans son sens initial.',
          'Read the implication in its original direction.',
        ),
      ),
      criterion(
        'counterexample',
        copy(
          'Mon contre-exemple est naturel, divisible par 2 et non divisible par 8.',
          'My counterexample is natural, divisible by 2 and not divisible by 8.',
        ),
        copy(
          'Vérifiez les deux propriétés pour réfuter la réciproque.',
          'Check both properties to refute the converse.',
        ),
      ),
    ],
    example: copy(
      'Soit n ∈ ℕ avec 8 | n. Il existe k ∈ ℕ tel que n = 8k = 2(4k), donc 2 | n. La condition 8 | n est suffisante, 2 | n nécessaire. Pour la réciproque, n = 6 convient : 2 | 6 mais 8 ne divise pas 6.',
      'Let n ∈ ℕ with 8 | n. There exists k ∈ ℕ such that n = 8k = 2(4k), so 2 | n. The condition 8 | n is sufficient and 2 | n necessary. For the converse, n = 6 works: 2 | 6 but 8 does not divide 6.',
    ),
  },
  {
    lesson: 'L06',
    id: 'L06-WR-01',
    source: 'Logique_01.pdf, pp. 24–25; L06 §5, exercises 3 and 4',
    prompt: copy(
      'Pour (A ∨ B) ⇒ C, écrivez la contraposée et la négation. Justifiez par les lois de Boole ou une table complète pourquoi la contraposée est équivalente à l’originale. Puis, sur ℕ, prouvez par contraposition que 12 | n implique 3 | n.',
      'For (A ∨ B) ⇒ C, write the contrapositive and negation. Use Boolean laws or a complete truth table to justify why the contrapositive is equivalent to the original. Then, over ℕ, prove by contraposition that 12 | n implies 3 | n.',
    ),
    criteria: [
      criterion(
        'scope',
        copy(
          'J’ai identifié A ∨ B comme hypothèse entière et C comme conclusion.',
          'I identified A ∨ B as the whole premise and C as the conclusion.',
        ),
        copy(
          'Gardez les parenthèses autour de A ∨ B.',
          'Keep parentheses around A ∨ B.',
        ),
      ),
      criterion(
        'contrapositive',
        copy(
          'Ma contraposée est ¬C ⇒ (¬A ∧ ¬B), ou une forme équivalente.',
          'My contrapositive is ¬C ⇒ (¬A ∧ ¬B), or an equivalent form.',
        ),
        copy(
          'Inversez le sens et niez les deux membres ; appliquez De Morgan.',
          'Reverse direction and negate both sides; apply De Morgan.',
        ),
      ),
      criterion(
        'negation',
        copy(
          'Ma négation est (A ∨ B) ∧ ¬C, ou une forme équivalente.',
          'My negation is (A ∨ B) ∧ ¬C, or an equivalent form.',
        ),
        copy(
          'Décrivez le cas où l’hypothèse est vraie et la conclusion fausse.',
          'Describe the case where the premise is true and conclusion false.',
        ),
      ),
      criterion(
        'equivalence',
        copy(
          'J’ai justifié l’équivalence pour toutes les valuations, sans la confondre avec la réciproque.',
          'I justified equivalence for all valuations, without confusing it with the converse.',
        ),
        copy(
          'Utilisez la loi de contraposition, une dérivation algébrique ou les huit lignes de la table.',
          'Use the contraposition law, an algebraic derivation or all eight truth-table rows.',
        ),
      ),
      criterion(
        'contraposition-proof',
        copy(
          'J’ai supposé que 3 ne divise pas n, déduit que 12 ne divise pas n, puis conclu par contraposition.',
          'I assumed 3 does not divide n, derived that 12 does not divide n, then concluded by contraposition.',
        ),
        copy(
          'Montrez pourquoi n = 12k donnerait n = 3(4k), ce qui contredit l’hypothèse.',
          'Show why n = 12k would give n = 3(4k), contradicting the assumption.',
        ),
      ),
    ],
    example: copy(
      'La contraposée est ¬C ⇒ ¬(A ∨ B), soit ¬C ⇒ (¬A ∧ ¬B). Les deux implications se réécrivent C ∨ ¬(A ∨ B), à commutativité près. La négation est (A ∨ B) ∧ ¬C. La réciproque n’est pas équivalente en général. Pour la preuve numérique, supposons que 3 ne divise pas n. Si 12 divisait n, alors n=12k=3(4k) pour un k∈ℕ, contradiction. Donc 12 ne divise pas n ; par contraposition, 12 | n implique 3 | n.',
      'The contrapositive is ¬C ⇒ ¬(A ∨ B), i.e. ¬C ⇒ (¬A ∧ ¬B). Both implications rewrite to C ∨ ¬(A ∨ B), up to commutativity. The negation is (A ∨ B) ∧ ¬C. The converse is not equivalent in general. For the numerical proof, assume 3 does not divide n. If 12 divided n, then n=12k=3(4k) for some k∈ℕ, a contradiction. So 12 does not divide n; by contraposition, 12 | n implies 3 | n.',
    ),
  },
  {
    lesson: 'L12',
    id: 'L12-WR-01',
    source: 'Logique_01.pdf, pp. 49–51; L12 §5, question 1',
    prompt: copy(
      'Niez ∀x ∈ ℝ [(x² > 9) ⇒ (x > 3)] sans NON devant un quantificateur. Décidez la vérité de l’originale et de sa négation avec une justification.',
      'Negate ∀x ∈ ℝ [(x² > 9) ⇒ (x > 3)] with no NOT before a quantifier. Decide the truth of the original and its negation with justification.',
    ),
    criteria: [
      criterion(
        'domain',
        copy(
          'J’ai conservé x ∈ ℝ et la portée du prédicat.',
          'I retained x ∈ ℝ and the scope of the predicate.',
        ),
        copy(
          'Parenthéser le prédicat entier avant de le nier.',
          'Bracket the entire predicate before negating it.',
        ),
      ),
      criterion(
        'quantifier',
        copy(
          'J’ai remplacé ∀ par ∃ et nié le prédicat.',
          'I replaced ∀ with ∃ and negated the predicate.',
        ),
        copy(
          'La négation d’une universelle cherche un témoin.',
          'Negating a universal statement seeks a witness.',
        ),
      ),
      criterion(
        'predicate',
        copy(
          'J’ai obtenu x² > 9 ∧ x ≤ 3 ou une forme équivalente.',
          'I obtained x² > 9 ∧ x ≤ 3 or an equivalent form.',
        ),
        copy(
          'L’hypothèse reste inchangée ; la frontière 3 est incluse dans ¬(x > 3).',
          'The premise stays unchanged; boundary 3 is included in ¬(x > 3).',
        ),
      ),
      criterion(
        'witness',
        copy(
          'J’ai donné un réel satisfaisant les deux conditions et conclu dans les deux sens.',
          'I gave a real satisfying both conditions and concluded for both statements.',
        ),
        copy(
          'Vérifiez les deux inégalités sur votre témoin, pas une seule.',
          'Verify both inequalities for your witness, not just one.',
        ),
      ),
    ],
    example: copy(
      '¬P ≡ ∃x ∈ ℝ [(x² > 9) ∧ (x ≤ 3)]. Par exemple x = −5 donne 25 > 9 et −5 ≤ 3. La négation est vraie ; l’universelle initiale est fausse. Tout réel strictement inférieur à −3 convient.',
      '¬P ≡ ∃x ∈ ℝ [(x² > 9) ∧ (x ≤ 3)]. For example x = −5 gives 25 > 9 and −5 ≤ 3. The negation is true; the original universal statement is false. Any real strictly below −3 works.',
    ),
  },
  {
    lesson: 'L17',
    id: 'L17-WR-01',
    source: 'Logique_01.pdf, pp. 71–81; L17 §5, exercises 1 and 3',
    prompt: copy(
      'Expliquez pourquoi « un cours est suivi par tous » implique « chacun suit au moins un cours ». Traduisez les deux phrases puis réfutez la réciproque sur E = {a,b} et C = {p,q}.',
      'Explain why “one course is taken by everyone” implies “everyone takes at least one course”. Translate both sentences, then refute the converse on E = {a,b} and C = {p,q}.',
    ),
    criteria: [
      criterion(
        'translation',
        copy(
          'J’ai défini I(x,c), les domaines E, C et écrit ∃c ∀x I(x,c) puis ∀x ∃c I(x,c).',
          'I defined I(x,c), domains E, C and wrote ∃c ∀x I(x,c), then ∀x ∃c I(x,c).',
        ),
        copy(
          'Distinguez le cours commun du cours qui peut dépendre de l’étudiant.',
          'Distinguish a shared course from a course that may depend on the student.',
        ),
      ),
      criterion(
        'direct',
        copy(
          'J’ai supposé un cours commun c₀, puis utilisé c₀ comme témoin pour tout x arbitraire.',
          'I assumed a shared course c₀, then used c₀ as a witness for every arbitrary x.',
        ),
        copy(
          'Le témoin extérieur doit fonctionner pour tous les étudiants.',
          'The outer witness must work for every student.',
        ),
      ),
      criterion(
        'model',
        copy(
          'Ma relation sur E × C a au moins un couple pour chaque étudiant, sans cours commun.',
          'My relation on E × C has at least one pair for every student, with no shared course.',
        ),
        copy(
          'Vérifiez toutes les lignes et toutes les colonnes du modèle.',
          'Check all rows and all columns of the model.',
        ),
      ),
      criterion(
        'conclusion',
        copy(
          'J’ai conclu que seule l’implication annoncée est garantie.',
          'I concluded that only the stated implication is guaranteed.',
        ),
        copy(
          'Un contre-modèle réfute la réciproque, pas l’implication directe.',
          'A countermodel refutes the converse, not the direct implication.',
        ),
      ),
    ],
    example: copy(
      'Soit I(x,c) : x suit c. Si ∃c₀ ∈ C ∀x ∈ E I(x,c₀), alors pour tout x ∈ E, le même c₀ témoigne de ∃c ∈ C I(x,c). Pour la réciproque, I = {(a,q),(b,p)} : chaque étudiant a un cours, mais aucun cours n’est commun.',
      'Let I(x,c) mean x takes c. If ∃c₀ ∈ C ∀x ∈ E I(x,c₀), then for every x ∈ E, the same c₀ witnesses ∃c ∈ C I(x,c). For the converse, I = {(a,q),(b,p)}: each student has a course, but no course is shared.',
    ),
  },
  {
    lesson: 'L45',
    id: 'L45-WR-01',
    source: 'coding.pdf, pp. 9–10, 14–15; L45, review questions 1 and 4',
    prompt: copy(
      'Pour c(x)=0, c(y)=1, c(z)=10, réfutez le décodage unique. Pour c₂(x)=0, c₂(y)=01, c₂(z)=011, prouvez le décodage unique des messages finis malgré l’absence de propriété préfixe.',
      'For c(x)=0, c(y)=1, c(z)=10, refute unique decodability. For c₂(x)=0, c₂(y)=01, c₂(z)=011, prove unique decodability of finite messages despite failure of prefix-freeness.',
    ),
    criteria: [
      criterion(
        'definition',
        copy(
          'J’ai énoncé l’injectivité sur les mots sources finis, pas seulement sur les symboles.',
          'I stated injectivity on finite source words, not just symbols.',
        ),
        copy(
          'Utilisez c(u)=c(v) ⇒ u=v pour u,v ∈ S*.',
          'Use c(u)=c(v) ⇒ u=v for u,v ∈ S*.',
        ),
      ),
      criterion(
        'collision',
        copy(
          'J’ai fourni deux mots sources distincts dont les encodages complets sont égaux.',
          'I provided two distinct source words with equal complete encodings.',
        ),
        copy(
          'Concaténez tous les bits des deux messages ; un simple préfixe ne suffit pas.',
          'Concatenate all bits of both messages; a shared prefix alone is insufficient.',
        ),
      ),
      criterion(
        'prefix',
        copy(
          'J’ai montré que 0 est préfixe d’un autre mot de c₂.',
          'I showed that 0 is a prefix of another codeword of c₂.',
        ),
        copy(
          'Comparez deux mots codes distincts de c₂.',
          'Compare two distinct codewords of c₂.',
        ),
      ),
      criterion(
        'general',
        copy(
          'J’ai justifié une découpe unique de toute concaténation finie, y compris la fin connue du message.',
          'I justified a unique parsing of every finite concatenation, including the known message end.',
        ),
        copy(
          'Repérez les zéros qui commencent les blocs et comptez les uns entre deux débuts.',
          'Locate the zeros starting blocks and count ones between successive starts.',
        ),
      ),
    ],
    example: copy(
      'c(z)=10=c(yx) et z≠yx : c n’est pas injectif. Pour c₂, 0 est préfixe de 01. Chaque zéro commence exactement un bloc ; le nombre de uns jusqu’au zéro suivant ou à la fin vaut 0, 1 ou 2, ce qui détermine le symbole. Ainsi tout message codé fini a une seule origine (le mot vide a l’origine vide).',
      'c(z)=10=c(yx) and z≠yx: c is not injective. For c₂, 0 is a prefix of 01. Each zero starts exactly one block; the count of ones until the next zero or the end is 0, 1 or 2, determining the symbol. Thus every finite encoded message has exactly one source (the empty word has the empty source).',
    ),
  },
  {
    lesson: 'L53',
    id: 'L53-WR-01',
    source: 'coding.pdf, pp. 49–54; L53, exercises and solutions, question 1',
    prompt: copy(
      'Démontrez H(S) ≤ L(c) pour un code binaire à décodage unique, symbole par symbole, puis caractérisez l’égalité dans les deux sens. Énoncez les hypothèses avant de commencer.',
      'Prove H(S) ≤ L(c) for a uniquely decodable binary symbol-by-symbol code, then characterise equality in both directions. State the assumptions before starting.',
    ),
    criteria: [
      criterion(
        'hypotheses',
        copy(
          'Alphabet fini, au moins deux symboles, pᵢ > 0, Σpᵢ = 1, code binaire à décodage unique et ℓᵢ entiers positifs.',
          'Finite alphabet, at least two symbols, pᵢ > 0, Σpᵢ = 1, uniquely decodable binary code and positive integer ℓᵢ.',
        ),
        copy(
          'Sans ces hypothèses, ne prétendez pas appliquer McMillan ou Gibbs.',
          'Without these assumptions, do not claim McMillan or Gibbs applies.',
        ),
      ),
      criterion(
        'kraft',
        copy(
          'J’ai obtenu 0 < K = Σ2^(−ℓᵢ) ≤ 1 par McMillan et défini qᵢ = 2^(−ℓᵢ)/K.',
          'I obtained 0 < K = Σ2^(−ℓᵢ) ≤ 1 by McMillan and defined qᵢ = 2^(−ℓᵢ)/K.',
        ),
        copy(
          'Distinguez une somme de poids d’une distribution normalisée.',
          'Distinguish a sum of weights from a normalised distribution.',
        ),
      ),
      criterion(
        'gibbs',
        copy(
          'J’ai vérifié qᵢ > 0 et Σqᵢ = 1 avant d’appliquer Gibbs.',
          'I verified qᵢ > 0 and Σqᵢ = 1 before applying Gibbs.',
        ),
        copy(
          'Écrivez la somme des qᵢ explicitement.',
          'Write the sum of qᵢ explicitly.',
        ),
      ),
      criterion(
        'sign',
        copy(
          'J’ai développé −Σpᵢ log₂(qᵢ) = L(c) + log₂K et expliqué log₂K ≤ 0.',
          'I expanded −Σpᵢ log₂(qᵢ) = L(c) + log₂K and explained log₂K ≤ 0.',
        ),
        copy(
          'Vérifiez les deux signes moins et le sens des inégalités.',
          'Check the two minus signs and inequality directions.',
        ),
      ),
      criterion(
        'equality',
        copy(
          'J’ai conclu H ≤ L et prouvé les deux sens de H=L ⇔ pᵢ=2^(−ℓᵢ) pour tout i.',
          'I concluded H ≤ L and proved both directions of H=L ⇔ pᵢ=2^(−ℓᵢ) for every i.',
        ),
        copy(
          'L’égalité exige simultanément p=q et K=1 ; prouvez aussi la réciproque.',
          'Equality requires both p=q and K=1; prove the converse too.',
        ),
      ),
    ],
    example: copy(
      'Sous les hypothèses indiquées, McMillan donne 0<K≤1. Posons qᵢ=2^(−ℓᵢ)/K ; qᵢ>0 et Σqᵢ=1. Gibbs donne H≤−Σpᵢlog₂qᵢ. Puis log₂qᵢ=−ℓᵢ−log₂K et Σpᵢ=1, donc −Σpᵢlog₂qᵢ=L+log₂K≤L puisque 0<K≤1. L’égalité équivaut à p=q et K=1, donc pᵢ=2^(−ℓᵢ). Réciproquement ces probabilités donnent K=1 et q=p, donc H=L.',
      'Under the stated assumptions, McMillan gives 0<K≤1. Set qᵢ=2^(−ℓᵢ)/K; qᵢ>0 and Σqᵢ=1. Gibbs gives H≤−Σpᵢlog₂qᵢ. Then log₂qᵢ=−ℓᵢ−log₂K and Σpᵢ=1, so −Σpᵢlog₂qᵢ=L+log₂K≤L because 0<K≤1. Equality is equivalent to p=q and K=1, hence pᵢ=2^(−ℓᵢ). Conversely these probabilities give K=1 and q=p, so H=L.',
    ),
  },
];

export type ReviewChoice = 'unreviewed' | 'met' | 'revise';

/** Locate the first self-reported gap or unchecked criterion, not a proof error. */
export function firstReviewGap(choices: readonly ReviewChoice[]) {
  const index = choices.findIndex((choice) => choice !== 'met');
  if (index < 0) return null;
  return { index, choice: choices[index]! };
}

export function rubricForLesson(lesson: string) {
  return writtenProofRubrics.find((rubric) => rubric.lesson === lesson);
}
