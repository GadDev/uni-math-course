export const progressCopy = {
  fr: {
    resume: 'Reprendre mon activité',
    resumeHint:
      'Votre dernière action enregistrée : lecture terminée ou exercice tenté. Les simples visites ne sont pas enregistrées.',
    noSavedActivity:
      'Aucune activité enregistrée. Choisissez une leçon pour commencer.',
    savedHistory: 'Voir ma progression et mon historique',
    readingCompleted: 'Lecture terminée',
    activityCompleted: 'Activité terminée',
    activitySessionOnly:
      'Résultats de cette séance uniquement, sans enregistrement dans la progression ni preuve de maîtrise.',
    readingHistory: 'Lectures terminées',
    readingHint:
      'Votre choix explicite de terminer une lecture, réversible depuis la leçon. Il ne prouve pas la maîtrise.',
    activityHint:
      'Les examens blancs et les ateliers ne sont pas enregistrés ici. « Activité terminée » décrit une fin de séance, sans preuve de maîtrise.',
    loading: 'Chargement de votre dernière activité…',
    reload: 'Réessayer',
    nav: 'Mon parcours',
    eyebrow: 'Mon parcours',
    heroLines: ['Avancer', 'Revenir', 'Comprendre'],
    attemptedCaption:
      'Versions actuellement proposées, essayées au moins une fois.',
    historyLabel: 'Historique des essais',
    historyCaption: (aided: number) =>
      aided === 0
        ? 'Tous les essais, aucun aidé.'
        : `Tous les essais, dont ${aided} aidé${aided > 1 ? 's' : ''}.`,
    masteryCaption:
      'Premières réponses correctes sans indice aux versions actuellement proposées.',
    archived:
      'Version archivée : conservée dans l’historique, hors du parcours actuel.',
    historyFeedback: 'Revoir l’explication de cette version',
    feedbackUnavailable:
      'L’explication de cette version n’est pas disponible. La réponse enregistrée est conservée.',
    revisit: 'À retravailler',
    continueLabel: 'À poursuivre',
    revisitHint: 'Relire l’explication, puis vérifier avec une autre question.',
    continueHint: 'Reprenez la pratique là où vous l’avez laissée.',
    allDone:
      'Toutes les versions actuelles sont essayées, sans erreur actuelle en suspens.',
    reread: 'Relire mon erreur',
    keepGoing: 'Continuer la pratique',
    recent: 'Derniers essais',
    aided: 'Correct · aidé',
    noteTitle: 'Repère :',
    note: [
      'une première réponse correcte sans indice est un indice de compréhension, pas une maîtrise complète.',
      'Indice ou nouvelle tentative : pas de nouvelle preuve indépendante.',
      'Ce repère reste à évaluer pendant le pilote.',
    ],
    detail: 'Détail par leçon',
    exercisesOf: 'exercices essayés',
    title: 'Votre progression',
    intro:
      'La lecture et les tentatives sont distinctes des premières réussites indépendantes. La maîtrise démontrée exige des confirmations supplémentaires.',
    unavailable:
      'La progression est momentanément indisponible. Réessayez dans quelques instants.',
    empty: 'Vous n’avez pas encore tenté d’exercice.',
    start: 'Commencer les exercices',
    attempts: 'Tentatives enregistrées',
    attempted: 'Exercices tentés',
    mastery: 'Premières réussites indépendantes',
    lesson: 'Leçon',
    exercise: 'Exercice',
    tries: 'Tentatives',
    correctTries: 'Réussies',
    latest: 'Dernière tentative',
    evidence: 'Preuve indépendante',
    notTried: 'Pas encore tenté',
    right: 'Correcte',
    wrong: 'À revoir',
    yes: 'Oui',
    no: 'Non',
    review: 'À retravailler',
    reviewIntro:
      'Exercices dont la dernière tentative est incorrecte. Reprenez-les depuis la leçon.',
    noMistakes: 'Aucune erreur en suspens. Bien joué.',
    yourAnswer: 'Votre réponse',
    wrongRows: 'Lignes incorrectes',
    retry: 'Refaire cet exercice',
    history: 'Historique récent',
    hintUsed: 'indice utilisé',
    counted: 'preuve indépendante enregistrée',
    practiceOnly: 'entraînement',
    back: 'Revenir à mon compte',
  },
  en: {
    resume: 'Resume my activity',
    resumeHint:
      'Your latest saved action: reading completed or exercise attempted. Page visits are not recorded.',
    noSavedActivity: 'No saved activity yet. Choose a lesson to start.',
    savedHistory: 'View my progress and history',
    readingCompleted: 'Reading completed',
    activityCompleted: 'Activity completed',
    activitySessionOnly:
      'Results for this session only, without saved progress or mastery evidence.',
    readingHistory: 'Completed reading',
    readingHint:
      'Your explicit choice to finish reading, reversible from the lesson. It is not mastery evidence.',
    activityHint:
      'Practice exams and workshops are not saved here. “Activity completed” describes the end of a session, without mastery evidence.',
    loading: 'Loading your latest activity…',
    reload: 'Try again',
    nav: 'My journey',
    eyebrow: 'My journey',
    heroLines: ['Advance', 'Revisit', 'Understand'],
    attemptedCaption: 'Currently offered versions tried at least once.',
    historyLabel: 'Attempt history',
    historyCaption: (aided: number) =>
      aided === 0
        ? 'All attempts, none aided.'
        : `All attempts, ${aided} of them aided.`,
    masteryCaption:
      'First correct responses without hints on currently offered versions.',
    archived: 'Archived version: kept in history, outside the current course.',
    historyFeedback: 'Review this version’s explanation',
    feedbackUnavailable:
      'This version’s explanation is unavailable. The recorded result is preserved.',
    revisit: 'Needs review',
    continueLabel: 'Keep going',
    revisitHint: 'Reread the explanation, then check with another question.',
    continueHint: 'Pick the practice up where you left it.',
    allDone: 'All current versions tried, no current open mistake.',
    reread: 'Review my mistake',
    keepGoing: 'Continue practising',
    recent: 'Latest attempts',
    aided: 'Correct · aided',
    noteTitle: 'Benchmark:',
    note: [
      'a correct first response without a hint is evidence of understanding, not full mastery.',
      'A hint or a repeat attempt is not new independent evidence.',
      'This benchmark is still to be evaluated during the pilot.',
    ],
    detail: 'Detail by lesson',
    exercisesOf: 'exercises tried',
    title: 'Your progress',
    intro:
      'Reading and attempts are distinct from independent first successes. Demonstrated mastery requires additional confirmation.',
    unavailable:
      'Progress is temporarily unavailable. Please try again shortly.',
    empty: 'You have not attempted an exercise yet.',
    start: 'Start the exercises',
    attempts: 'Saved attempts',
    attempted: 'Exercises attempted',
    mastery: 'Independent first successes',
    lesson: 'Lesson',
    exercise: 'Exercise',
    tries: 'Attempts',
    correctTries: 'Correct',
    latest: 'Latest attempt',
    evidence: 'Independent evidence',
    notTried: 'Not attempted yet',
    right: 'Correct',
    wrong: 'To review',
    yes: 'Yes',
    no: 'No',
    review: 'Needs review',
    reviewIntro:
      'Exercises whose latest attempt is incorrect. Try them again from the lesson.',
    noMistakes: 'No open mistakes. Well done.',
    yourAnswer: 'Your answer',
    wrongRows: 'Incorrect rows',
    retry: 'Try this exercise again',
    history: 'Recent history',
    hintUsed: 'hint used',
    counted: 'recorded independent evidence',
    practiceOnly: 'practice',
    back: 'Back to my account',
  },
} as const;
