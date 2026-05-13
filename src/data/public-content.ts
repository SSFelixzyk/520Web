import type {
  FlavorItem,
  Observation,
  ProfileItem,
  SideEffect,
  StoryCard,
} from "@/types/content";

export const profileItems: ProfileItem[] = [
  {
    label: "名称",
    value: "鸡尾酒小姐",
    hiddenNote: "不是普通昵称，是本指南唯一指定主角。",
    accent: "mint",
  },
  {
    label: "色泽",
    value: "青绿色，清爽但不简单",
    hiddenNote: "看起来像夏天，靠近后会发现里面藏着很多层。",
    accent: "lemon",
  },
  {
    label: "外观",
    value: "小小一杯，但存在感很强",
    hiddenNote: "体型小巧，气场一点也不小。",
    accent: "blush",
  },
  {
    label: "推荐搭配",
    value: "寿司郎、小猫、萨摩耶、旅行和很多废话",
    hiddenNote: "尤其适合在吃饱之后慢慢散步，顺便讲一点没用但开心的话。",
    accent: "peach",
  },
  {
    label: "隐藏口感",
    value: "有姐姐感，也会撒娇",
    hiddenNote: "成熟和可爱不是冲突项，它们会在这杯鸡尾酒里同时出现。",
    accent: "lavender",
  },
  {
    label: "注意事项",
    value: "请认真对待，请记得多夸她",
    hiddenNote: "以及不要让她一直当老好人。",
    accent: "mint",
  },
];

export const flavors: FlavorItem[] = [
  {
    surface: "小巧可爱",
    hidden: "小小一杯，但不是可以被随便忽略的一杯。",
  },
  {
    surface: "乐观开朗",
    hidden: "有活力是真的，会把事情藏起来自己消化也是真的。",
  },
  {
    surface: "做事厉害",
    hidden: "做了很多活动，也把实习和工作安排得很好，但偶尔也会被自己的脑袋绕住。",
  },
  {
    surface: "好像很好相处",
    hidden: "她不太喜欢拒绝别人，所以更需要有人认真看见她的勉强。",
  },
  {
    surface: "有点小脾气",
    hidden: "更多时候是嘴硬气泡，冒出来一下，又很快被甜味盖住。",
  },
];

export const sideEffects: SideEffect[] = [
  {
    title: "记录欲增强",
    description: "开始更认真记住她说过的小事，还有她没说出口的情绪。",
    icon: "notebook",
  },
  {
    title: "普通日子变甜",
    description: "一顿饭、一段路、几句废话，都开始变得值得保存。",
    icon: "sparkle",
  },
  {
    title: "分享冲动增加",
    description: "看到小猫、萨摩耶、寿司和好看的云，都会想发给她。",
    icon: "sushi",
  },
  {
    title: "方向感校准失败",
    description: "因为她有点小路痴，所以小猫决定把每次走过的路都记下来。",
    icon: "map",
  },
  {
    title: "长期收藏倾向",
    description: "越来越觉得告白不一定要很正式，也可以藏在一本指南里。",
    icon: "heart",
  },
];

export const observations: Observation[] = [
  {
    date: "某一天",
    tag: "嘴硬气泡",
    title: "她说自己没事",
    description: "但真正靠近之后，会发现那句话下面其实还有一点点在意。",
  },
  {
    date: "某一次",
    tag: "隐藏甜味",
    title: "她看到喜欢的东西",
    description: "会停下来多看几秒，那几秒比她嘴上说的“还好”诚实很多。",
  },
  {
    date: "某顿饭",
    tag: "寿司郎搭配",
    title: "回转寿司很适合观察鸡尾酒",
    description: "因为她会一边吃东西，一边认真吐槽世界。",
  },
  {
    date: "某段路",
    tag: "旅行记录",
    title: "只是走了一段路",
    description: "但后来想起来，那段路像被青绿色气泡轻轻标记过。",
  },
];

export const storyCards: StoryCard[] = [
  {
    title: "第一口",
    text: "有一只金渐层小猫，本来只是路过。后来它发现，这杯青绿色鸡尾酒会发光。",
    sticker: "01",
  },
  {
    title: "认真研究",
    text: "小猫开始记录：这杯鸡尾酒有姐姐感，也会撒娇；很厉害，也会偶尔傻傻地转不过弯。",
    sticker: "02",
  },
  {
    title: "隐藏层次",
    text: "它发现鸡尾酒会照顾很多人，却不一定会照顾自己。于是小猫决定靠近一点，再靠近一点。",
    sticker: "03",
  },
  {
    title: "秘密附录",
    text: "有些内容不适合写在目录里，只适合被认真发现。",
    sticker: "??",
    easterEgg: true,
  },
];

export const endingText = [
  "这份指南不是写完就结束的东西。",
  "它更像一个慢慢更新的收藏夹。",
  "以后我们去过的地方、吃过的东西、说过的废话，我都想一点一点补进来。",
  "因为我喜欢的不是某一个瞬间的你，是会继续变化、继续发光、继续被我发现的你。",
];
