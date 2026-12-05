import { el } from '../core/dom';

export function aboutView(go: (hash: string) => void) {
  const root = el('div', { class: 'about-view' });
  root.append(
    el('h1', { text: '关于这本小册' }),
    el('p', {
      class: 'about-lead',
      text: '「课堂地理小册」是一份配套学习的教学演示：把 2024 年秋季人教版《地理》七年级上册的课目结构，做成可以在浏览器里拖、点、滑的互动书页。它的目标不是替代课本，而是让学生在投屏或自己的手机上，把课本里的一句结论亲手试出来。',
    }),
  );

  const cols = el('div', { class: 'about-cols' });

  cols.appendChild(
    section('课目依据', [
      '依据 2024 年秋季起使用的人教版《地理》七年级上册（根据《义务教育地理课程标准（2022 年版）》修订）编制，不是旧版「第一章 地球和地图」「第四章 居民与聚落」的五章结构。',
      '覆盖：地理第一课；第一章地球（宇宙环境、地球与地球仪、地球的运动）；第二章地图（阅读、地形图判读、选择和应用）；跨学科主题学习「美化校园」；第三章陆地和海洋（大洲和大洋、世界的地形、海陆的变迁）；第四章天气与气候（多变的天气、气温、降水、世界的气候）；第五章居民与文化（人口与人种、城镇与乡村、多样的文化）；第六章发展与合作；跨学科主题学习「探索外来食料作物传播史」；附录（图例、世界的国家和地区、世界地形图）。',
      '各节小标题与教材一致；主线讲解只保留与课本一致的知识点与用语，拓展内容单独标注。',
    ]),
  );

  cols.appendChild(
    section('怎么用', [
      '桌面：左右双页，左页读、右页动。右侧画布可以直接拖动旋转，滚轮或双指缩放；下方控制台是本节的操作。',
      '手机：单栏堆叠，画布在上、讲解在下；控件为触摸放大版，横竖屏都可用。',
      '每一节右上角有「全屏」和「重置」两个按钮；键盘 ← → 可翻到上一节、下一节。',
    ]),
  );

  cols.appendChild(
    section('图件与数据', [
      '课文插图与官方地图的位置，按章、节预留在 assets/textbook/ 下，文件名与各节图注一一对应；图件由教材图件包提供，仅用于本教学演示的配套学习。',
      '未放入图件时，界面显示统一的「对照课本第 X 页插图」占位卡，并注明该图在教材中的位置，方便学生对照纸书。',
      '书中的互动地图、剖面、气候图与 3D 模型为原创示意，海岸线粗轮廓来自 Natural Earth 1:110m（公有领域）。示意数据用于建立分布大势的印象，不作为精确测量依据。',
      '标有「拓展」的区块是补充材料（更新的公开数据、额外例子、更细的交互），与课本主线分开，且不替代主线。',
    ]),
  );

  cols.appendChild(
    section('已知限制', [
      '官方图件需由教材图件包提供；本仓库不打包整本教材 PDF 或连续翻页图，也不提供教材下载链接。',
      '世界气候、人口密度、气温与降水图层为教学示意，采用简化模型绘制，读数用于理解分布规律，不作气象或统计引用。',
      '3D 场景为低多边形简化模型，比例与真实地形、天体尺寸不同（例如太阳系模型压缩了距离），界面中已注明「示意」。',
      '手机端首次进入 3D 场景需要设备支持 WebGL；低端设备会自动降低像素比，不影响交互。',
    ]),
  );

  cols.appendChild(
    section('技术', [
      'Vite + TypeScript + Three.js，纯前端静态站点，无后端、无账号、无第三方地图服务。',
      'npm install 安装依赖，npm run dev 本地预览，npm run build 产出可静态部署的 dist/。',
      '中文字体使用系统字体回退（苹方 / 微软雅黑 / 思源），不依赖 Google Fonts，中国大陆网络下仍可正常显示。',
    ]),
  );

  cols.appendChild(
    section('编写口径', [
      '涉及人种、宗教、文化与国家发展水平时，保持尊重与中性：人种差异是长期适应的外貌差异，同属人类，没有优劣；宗教介绍只作客观说明，不评判、不戏说。',
      '涉及国界与地区名称的底图仅用于教学示意，不作边界判定；有争议的名称保持中性、简略。',
      '全书所有「拓展」内容均与课本主线分开呈现，不改变课本结论。',
    ]),
  );

  root.appendChild(cols);

  root.appendChild(
    el('div', {
      class: 'disclaimer',
      html:
        '<b>声明</b><br>本产品是教学演示，不是官方教材本身，也不代表人民教育出版社。课文插图与官方地图选自人教版《地理》七年级上册（2024 年秋），仅用于配套学习；产品中不使用人教社、课程教材研究所等官方标识作为本产品标识。',
    }),
  );

  root.appendChild(
    el(
      'div',
      { style: { marginTop: '18px', display: 'flex', gap: '10px', flexWrap: 'wrap' } },
      el('button', { class: 'icon-btn touch-btn', type: 'button', onclick: () => go('#/geo'), text: '← 返回封面' }),
      el('button', { class: 'icon-btn', type: 'button', onclick: () => go('#/toc'), text: '全书目录' }),
    ),
  );

  return { el: root, dispose() {} };
}

function section(title: string, paras: string[]) {
  const b = el('div', { class: 'about-block' }, el('h2', { text: title }));
  for (const p of paras) b.appendChild(el('p', { text: p }));
  return b;
}
