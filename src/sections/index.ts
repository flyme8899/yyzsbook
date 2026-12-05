import type { Section } from '../data/types';
import { firstClass } from './s-first';
import { ch1_1 } from './s-1-1';
import { ch1_2 } from './s-1-2';
import { ch1_3 } from './s-1-3';
import { ch2_1 } from './s-2-1';
import { ch2_2 } from './s-2-2';
import { ch2_3 } from './s-2-3';
import { campus } from './s-campus';
import { ch3_1 } from './s-3-1';
import { ch3_2 } from './s-3-2';
import { ch3_3 } from './s-3-3';
import { ch4_1 } from './s-4-1';
import { ch4_2 } from './s-4-2';
import { ch4_3 } from './s-4-3';
import { ch4_4 } from './s-4-4';
import { ch5_1 } from './s-5-1';
import { ch5_2 } from './s-5-2';
import { ch5_3 } from './s-5-3';
import { ch6 } from './s-6';
import { food } from './s-food';
import { appendix } from './s-appendix';

export const SECTIONS: Section[] = [
  firstClass,
  ch1_1,
  ch1_2,
  ch1_3,
  ch2_1,
  ch2_2,
  ch2_3,
  campus,
  ch3_1,
  ch3_2,
  ch3_3,
  ch4_1,
  ch4_2,
  ch4_3,
  ch4_4,
  ch5_1,
  ch5_2,
  ch5_3,
  ch6,
  food,
  appendix,
];

export const SECTION_MAP = new Map(SECTIONS.map((s) => [s.id, s]));
