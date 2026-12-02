export const HERO_STATS = [
  { value: '1998', unit: '年', label: '深耕民办教育办学积淀' },
  { value: '3', unit: '大', label: '华中与华东生态寄宿校区' },
  { value: '780', unit: '余名', label: '中外籍名优骨干教师团队' },
  { value: '60', unit: '%', label: '最高校园绿化率生态学府' },
  { value: '13,000', unit: '+', label: '海内外知名高校毕业生校友' },
]

export const K12_STAGES = [
  {
    id: 'primary',
    num: '01',
    tag: '1-6 年级 · PRIMARY',
    title: '小学部',
    subtitle: '保护好奇心 · 多元启蒙 · 习惯养成',
    description:
      '立足国家基础课程与双语浸润，开设丰富阅读、自然探究与艺体特色校本课程，夯实终身学习与品格根基。',
    chips: ['双语浸润课堂', '每日阳光体育', '阅读习惯养成'],
    bannerEyebrow: '核心培养目标 · PRIMARY SCHOOL (1-6年级)',
    bannerTitle: '小学部：保护好奇心，在阅读与运动中建立终身受益的好习惯',
    bannerDesc:
      '通过生活化、项目式学习体验与全人习惯养成体系，引导孩子在关爱与鼓励中建立自信，让学习成为主动探索的乐趣。',
    ctaLabel: '查看小学部课程详情',
  },
  {
    id: 'middle',
    num: '02',
    tag: '7-9 年级 · MIDDLE',
    title: '初中部',
    subtitle: '夯实基础 · 思维拓展 · 自主管理',
    description:
      '聚焦学科核心素养与思维方法训练，推行导师制分层辅导与学术竞赛社团，培养自主管理与高效学习能力。',
    chips: ['名师导师制', '数理思维拓展', '寄宿书院管理'],
    bannerEyebrow: '核心培养目标 · MIDDLE SCHOOL (7-9年级)',
    bannerTitle: '初中部：夯实学科根基，在思辨与合作中激发青春内驱力',
    bannerDesc:
      '建立“基础巩固+拔尖创新”双轨课程体系，结合寄宿书院制生活指导，帮助学子平稳跨越青春期并冲刺理想高中。',
    ctaLabel: '查看初中部课程详情',
  },
  {
    id: 'high',
    num: '03',
    tag: '10-12 年级 · HIGH',
    title: '高中部',
    subtitle: '精准提分 · 多元升学 · 冲击名校',
    description:
      '依托黄冈名师教研团队与新高考选科走班体系，定制清北强基、双一流冲刺及艺体特长多元升学路径。',
    chips: ['黄冈教研赋能', '强基计划培优', '一生一案规划'],
    bannerEyebrow: '核心培养目标 · HIGH SCHOOL (10-12年级)',
    bannerTitle: '高中部：精准高效备考，助力每一位学子圆梦海内外顶尖学府',
    bannerDesc:
      '整合集团优质教研资源与生涯规划指导中心，为每位高中生定制个性化升学方案，实现学业成绩与综合素质双丰收。',
    ctaLabel: '查看高中部课程详情',
  },
  {
    id: 'international',
    num: '04',
    tag: 'GLOBAL / INTERNATIONAL',
    title: '国际部 / 留学生部',
    subtitle: 'IB / AP / 剑桥 · 国内外双通道',
    description:
      '引入剑桥国际课程（A-Level/IGCSE）、AP及中韩日多元升学项目，提供全英文学术环境与海外名校申请直通服务。',
    chips: ['剑桥官方授权', '外教小班授课', '全球名校直通'],
    bannerEyebrow: '核心培养目标 · INTERNATIONAL DIVISION',
    bannerTitle: '国际部：融通中西课程精华，铺就通往世界百强名校的稳健阶梯',
    bannerDesc:
      '外籍学术导师与资深升学顾问全程护航，兼顾中国文化底蕴与全球胜任力培养，已助力千余名学子步入世界名校。',
    ctaLabel: '查看国际部课程详情',
  },
]

export const CAMPUSES = [
  {
    id: 'xinyu',
    name: '新余大光华国际学校',
    badge: '1998年创校 · 集团发祥地',
    location: '江西省新余市仙女湖区',
    image: '/images/campus-xinyu.jpg',
    metrics: [
      { value: '300', unit: '亩', label: '占地面积' },
      { value: '11', unit: '万㎡', label: '建筑面积' },
      { value: '100', unit: '余间', label: '标准化教室' },
    ],
    description:
      '始建于1998年，集团办学起点与文化根脉。校园依山傍水，获评“全国民办教育先进单位”“江西省示范性国际学校”。',
    tags: '全寄宿制 · 多元文化教育',
  },
  {
    id: 'weihai',
    name: '威海大光华国际学校',
    badge: '2003年创校 · 生态滨海',
    location: '山东省威海市经济技术开发区',
    image: '/images/campus-weihai.jpg',
    metrics: [
      { value: '216', unit: '亩', label: '占地面积' },
      { value: '60', unit: '%', label: '校园绿化率' },
      { value: '20', unit: '亩', label: '生态绿地广场' },
    ],
    description:
      '坐落于最适人类居住的海滨城市威海，建筑与园林相融，涵盖小学至高中及国际留学生部，打造国际化滨海生态学府。',
    tags: '小班化双语 · 留学直通',
  },
  {
    id: 'huanggang',
    name: '黄冈大光华高级中学',
    badge: '高起点规划 · 荆楚名校',
    location: '湖北省黄冈市黄州区',
    image: '/images/campus-huanggang.jpg',
    metrics: [
      { value: '251', unit: '亩', label: '占地面积' },
      { value: '21.5', unit: '万㎡', label: '建筑面积' },
      { value: '34', unit: '栋', label: '现代化教学楼宇' },
    ],
    description:
      '传承黄冈百年基础教育深厚底蕴，引入集团现代书院制管理与智慧校园系统，配备高标准实验室与科创艺术中心。',
    tags: '百年名校基因 · 强基培优',
  },
]

export const FACILITIES = [
  {
    tag: 'SPORTS ARENA',
    title: '国际标准室内综合体育馆 & 恒温游泳馆',
    subtitle: '全年恒温泳道、NBA级木地板篮球场与羽毛球馆，保障风雨无阻的阳光体育课。',
    image: '/images/facility-arena.jpg',
  },
  {
    tag: 'PERFORMING ARTS',
    title: '千人学术报告厅 & 戏剧音乐剧场',
    subtitle: '专业声学设计与全套数字舞台灯光系统，承载名家讲坛、国际文化节与戏剧展演。',
    image: '/images/facility-theater.jpg',
  },
]

export const CLUBS = [
  {
    tag: 'TECHNOLOGY CLUB',
    title: '科技与计算机创客俱乐部',
    subtitle: '开设人工智能、机器人编程、3D打印与无人机航模社团，屡获国家级科创赛事奖项。',
    image: '/images/club-tech.jpg',
  },
  {
    tag: 'BASKETBALL & SPORTS',
    title: '校际体育竞技与高尔夫/马术',
    subtitle: '涵盖校篮球队、足球队、网球、高尔夫及体能训练营，锻造强健体魄与团队精神。',
    image: '/images/club-sports.jpg',
  },
  {
    tag: 'ART & FOLK MUSIC',
    title: '中华民乐团与视觉艺术俱乐部',
    subtitle: '古筝、二胡、管弦乐与国画油画工作坊并行，涵养东方审美底蕴与艺术表达力。',
    image: '/images/club-art.jpg',
  },
]

export const SPIRIT_PILLARS = [
  {
    num: '培养目标 01',
    title: '学会求知',
    desc: '激发好奇心与内驱力，掌握自主探究、批判性思考与终身学习的方法。',
  },
  {
    num: '培养目标 02',
    title: '学会做事',
    desc: '强化跨学科实践与科创能力，培养解决真实世界复杂问题的行动力。',
  },
  {
    num: '培养目标 03',
    title: '学会共处',
    desc: '尊重多元文化与个体差异，涵养同理心、团队协作与全球领导力胸怀。',
  },
  {
    num: '培养目标 04',
    title: '学会生存',
    desc: '强健体魄与阳光心理，具备独立生活自理能力与面对挑战的抗挫韧性。',
  },
]

export const NEWS_ITEMS = [
  {
    day: '21',
    month: '2026-06',
    title: '2026-2027学年春季插班生暨秋季新生校园开放日预约开启',
    summary:
      '新余、威海、黄冈三大校区同步开启沉浸式探校体验，家长与学子可零距离观摩双语课堂、体验寄宿书院生活并面对面咨询招生政策。',
  },
  {
    day: '04',
    month: '2026-06',
    title: '传承五四精神 · 大光华学子优秀人文社科成果展圆满举行',
    summary:
      '来自初高中及国际部的百余名学子围绕历史文化、社会调研与全球议题展开双语答辩与成果展示，展现当代青少年的家国情怀与学术视野。',
  },
  {
    day: '28',
    month: '2026-05',
    title: '名校研学赋能 · 百名校长参访团莅临威海大光华国际学校深度交流',
    summary:
      '来自华东与华中地区的百余位教育界专家及校长走进威海校区，重点考察小班化双语教学改革、生态校园建设及多元化升学体系。',
  },
]
