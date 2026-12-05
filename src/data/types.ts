export type FigureRef = {
  /** assets/textbook/ 下的文件名（不含扩展名） */
  slot: string;
  caption: string;
  /** 教材页码，仅用于图注对照，不作为翻页 */
  page?: number;
};

export type Point = { h?: string; t: string };

export type SectionCtx = {
  /** 画布容器 */
  stage: HTMLElement;
  /** 控制台容器 */
  deck: HTMLElement;
  /** 小节根节点，用于查询 */
  root: HTMLElement;
};

export type Section = {
  id: string;
  chapterId: string;
  kicker: string;
  title: string;
  page: number;
  headings: string[];
  intro: string;
  points: Point[];
  figure?: FigureRef;
  extend: string[];
  hint?: string;
  build: (stage: HTMLElement, deck: HTMLElement, side?: HTMLElement) => void | (() => void);
};

export type Chapter = {
  id: string;
  no: string;
  title: string;
  page: number;
  tint: string;
  sections: string[];
  theme?: boolean;
};

export type SectionMeta = { id: string; title: string; page: number; kicker: string };
