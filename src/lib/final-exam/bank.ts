// Server only. Immutable content version; never import into a client island.
import legacyData from '../../../exercises/final-exam/v1.json' with { type: 'json' };
import data from '../../../exercises/final-exam/v2.json' with { type: 'json' };
import type { ExamVersion, Question } from './types.ts';
export const bank = data as Question[];
export const legacyBank = legacyData as Question[];
export const bankForVersion = (version: ExamVersion) =>
  version === 1 ? legacyBank : bank;
