/**
 * 选书页用的课本目录。
 * 只记录书名、科目、册次和课文标题，方便对照纸质课本。
 * 不收录课文正文。书桌上每一科只放现在做好的一册。
 * 历史课文标题与页码按 2024 年秋修订的七年级上册目录。
 */

export type ShelfBook = {
  id: 'geo' | 'hist';
  subject: string;
  series: string;
  work: string;
  volume: string;
  edition: string;
  product: string;
  /** public/assets/textbook/covers/ 下的正式封面，只铺在书桌的书面上 */
  cover: string;
  href: string;
  tint: string;
  enter: string;
  note: string;
};

export type ShelfSubject = {
  id: string;
  name: string;
  books: ShelfBook[];
};

const geoBook: ShelfBook = {
  id: 'geo',
  subject: '地理',
  series: '义务教育教科书',
  work: '《地理》',
  volume: '七年级上册',
  edition: '2024 秋修订',
  product: '课堂地理小册',
  cover: 'geo-7a-2024-cover.jpg',
  href: '#/geo',
  tint: '#2f6f6a',
  enter: '拿起来，进入小册',
  note: '下一层是现有的章节互动：封面、目录和每一节都还在。',
};

const histBook: ShelfBook = {
  id: 'hist',
  subject: '历史',
  series: '义务教育教科书',
  work: '《中国历史》',
  volume: '七年级上册',
  edition: '2024 秋修订',
  product: '课堂历史小册',
  cover: 'hist-7a-2024-cover.jpg',
  href: '#/hist',
  tint: '#a8674f',
  enter: '拿起来，进入课文',
  note: '下一层是单元和课文目录。第2课的互动场景在另一份草稿里。',
};

export const SHELF: ShelfSubject[] = [
  { id: 'geo', name: '地理', books: [geoBook] },
  { id: 'hist', name: '历史', books: [histBook] },
];

export type HistoryLesson = {
  id: string;
  no: string;
  title: string;
  page: number;
  /** 互动场景做在本仓库以外的草稿中 */
  elsewhere?: boolean;
};

export type HistoryUnit = {
  id: string;
  no: string;
  title: string;
  page: number;
  tint: string;
  lessons: HistoryLesson[];
};

export const HISTORY_UNITS: HistoryUnit[] = [
  {
    id: 'hu1',
    no: '第一单元',
    title: '史前时期：原始社会与中华文明的起源',
    page: 2,
    tint: '#8a5a3a',
    lessons: [
      { id: 'h1', no: '第1课', title: '远古时期的人类活动', page: 4 },
      { id: 'h2', no: '第2课', title: '原始农业与史前社会', page: 9, elsewhere: true },
      { id: 'h3', no: '第3课', title: '中华文明的起源', page: 15 },
    ],
  },
  {
    id: 'hu2',
    no: '第二单元',
    title: '夏商周时期：奴隶制王朝的更替和向封建社会的过渡',
    page: 20,
    tint: '#a8823c',
    lessons: [
      { id: 'h4', no: '第4课', title: '夏商西周王朝的更替', page: 22 },
      { id: 'h5', no: '第5课', title: '动荡变化中的春秋时期', page: 28 },
      { id: 'h6', no: '第6课', title: '战国时期的社会变革', page: 33 },
      { id: 'h7', no: '第7课', title: '百家争鸣', page: 39 },
      { id: 'h8', no: '第8课', title: '夏商周时期的科技与文化', page: 44 },
    ],
  },
  {
    id: 'hu3',
    no: '第三单元',
    title: '秦汉时期：统一多民族封建国家的建立和巩固',
    page: 50,
    tint: '#8a4b3a',
    lessons: [
      { id: 'h9', no: '第9课', title: '秦统一中国', page: 52 },
      { id: 'h10', no: '第10课', title: '秦末农民大起义', page: 58 },
      { id: 'h11', no: '第11课', title: '西汉建立和“文景之治”', page: 63 },
      { id: 'h12', no: '第12课', title: '大一统王朝的巩固', page: 67 },
      { id: 'h13', no: '第13课', title: '东汉的兴衰', page: 73 },
      { id: 'h14', no: '第14课', title: '丝绸之路的开通与经营西域', page: 78 },
      { id: 'h15', no: '第15课', title: '秦汉时期的科技与文化', page: 84 },
    ],
  },
  {
    id: 'hu4',
    no: '第四单元',
    title: '三国两晋南北朝时期：政权分立与民族交融',
    page: 90,
    tint: '#5c6b7a',
    lessons: [
      { id: 'h16', no: '第16课', title: '三国鼎立', page: 92 },
      { id: 'h17', no: '第17课', title: '西晋的短暂统一和北方各族的内迁', page: 98 },
      { id: 'h18', no: '第18课', title: '东晋南朝政治和江南地区开发', page: 102 },
      { id: 'h19', no: '第19课', title: '北朝政治和北方民族大交融', page: 107 },
      { id: 'h20', no: '第20课', title: '三国两晋南北朝时期的科技与文化', page: 113 },
      { id: 'h21', no: '第21课', title: '活动课　从考古发现看中华文明的起源', page: 119 },
    ],
  },
];

export function historyNav(id: string) {
  const flat: { unit: HistoryUnit; lesson: HistoryLesson }[] = [];
  for (const unit of HISTORY_UNITS) {
    for (const lesson of unit.lessons) flat.push({ unit, lesson });
  }
  const index = flat.findIndex((item) => item.lesson.id === id);
  if (index < 0) return null;
  return {
    unit: flat[index].unit,
    lesson: flat[index].lesson,
    prev: index > 0 ? flat[index - 1].lesson : null,
    next: index < flat.length - 1 ? flat[index + 1].lesson : null,
  };
}
