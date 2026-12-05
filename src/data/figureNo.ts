/** 教材图号：与 2024 年秋人教版《地理》七年级上册插图对应
 *  未列出的节用章节节次表示，不编造图号。
 */
import type { Section } from './types';

const FIG_NO: Record<string, string> = {
  'ch1-2': '图1.17',
  'ch1-3': '图1.24',
  'ch2-1': '图2.2',
  'ch2-2': '图2.13',
  'ch4-1': '图4.16',
  'ch4-2': '图4.11',
  'ch4-3': '图4.20',
};

export function figNo(sec: Section): string {
  return FIG_NO[sec.id] ?? sec.kicker;
}
