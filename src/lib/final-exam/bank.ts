// Server only. Immutable content version; never import into a client island.
import legacyData from '../../../exercises/final-exam/v1.json' with { type: 'json' };
import v2Data from '../../../exercises/final-exam/v2.json' with { type: 'json' };
import additions from '../../../exercises/final-exam/v3-additions.json' with { type: 'json' };
import type { ExamVersion, Question } from './types.ts';
export const v2Bank = v2Data as Question[];
export const bank = [...v2Bank, ...(additions as Question[])];
export const legacyBank = legacyData as Question[];
export const bankForVersion = (version: ExamVersion) =>
  version === 1 ? legacyBank : version === 2 ? v2Bank : bank;
