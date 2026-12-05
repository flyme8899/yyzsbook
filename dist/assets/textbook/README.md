# 官方图件位（自备图片）

本目录用于放**教材图件包**中的课文插图与官方地图。课文插图不随包分发（版权原因），页面在缺图时会显示统一设计的「对照课本第 X 页插图」占位卡，不会出现破图。

书桌入口只用两张正式封面，放在 `covers/`，不作为产品标志：

| 文件 | 用途 |
|---|---|
| `covers/geo-7a-2024-cover.jpg` | 义务教育教科书《地理》七年级上册（2024）封面，铺在书桌上的地理书 |
| `covers/hist-7a-2024-cover.jpg` | 义务教育教科书《中国历史》七年级上册（2024）封面，铺在书桌上的历史书 |

这里只有这两张封面，没有整本教材、内页或连续翻页图。

## 用法

把图片按下表命名放到本目录（构建时会原样复制到 `dist/assets/textbook/`，页面路径为 `assets/textbook/<slot>.jpg`）：

| 文件名（相对本目录） | 教材页 | 图件 |
|---|---|---|
| `lesson/first-class.jpg` | 1 | 地理第一课开篇图 |
| `ch1-1/solar-system.jpg` | 7 | 太阳系示意（八颗行星与太阳的相对位置） |
| `ch1-2/globe.jpg` | 14 | 地球仪上的地轴、两极与经纬线 |
| `ch1-3/day-night.jpg` | 22 | 昼夜交替与晨昏线示意 |
| `ch2-1/campus-map.jpg` | 29 | 校园平面图与比例尺、指向标、图例 |
| `ch2-2/contour.jpg` | 33 | 等高线地形图（山峰、山脊、山谷、鞍部、陡崖） |
| `ch2-3/map-types.jpg` | 38 | 不同用途的地图 |
| `ch3-1/world-ocean-land.jpg` | 45 | 世界海陆分布（七大洲与四大洋） |
| `ch3-2/world-relief.jpg` | 53 | 世界地形图（分层设色） |
| `ch3-3/fossil.jpg` | 58 | 喜马拉雅山海洋生物化石与海陆变迁的证据 |
| `ch4-1/weather-symbols.jpg` | 67 | 常用天气符号与天气预报图 |
| `ch4-2/world-temp.jpg` | 73 | 世界年平均气温分布图 |
| `ch4-3/world-precip.jpg` | 80 | 世界年降水量分布图 |
| `ch4-4/climate-map.jpg` | 85 | 世界气候类型分布图 |
| `ch5-1/population-density.jpg` | 93 | 世界人口密度分布图 |
| `ch5-2/village-city.jpg` | 99 | 乡村景观与城镇景观对比 |
| `ch5-3/languages.jpg` | 104 | 世界主要语言和宗教分布 |
| `ch6/world-development.jpg` | 110 | 发达国家与发展中国家的分布 |
| `campus/school-plan.jpg` | 41 | 校园平面图（跨学科主题学习「美化校园」） |
| `food/crop-origin.jpg` | 118 | 外来食料作物原产地与传播路径 |
| `appendix/world-relief.jpg` | 122 | 世界地形图（附录） |

## 建议

- 单张图件即可，**不要把整本教材 PDF 或整页扫描件打包进仓库**。
- 宽度 1200–1600 px、JPEG 质量 80 左右即可，兼顾投影清晰度与体积。
- 若图片比例与页面卡片不一致，用 `object-fit: cover` 裁切；重要图例、注记尽量留在画面中部。
- 如使用其他来源的替代图，请同步修改 `src/sections/*.ts` 中对应 `figure.caption`，并说明来源，避免让学生误认为教材原图。
