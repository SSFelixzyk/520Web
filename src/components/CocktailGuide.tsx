"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  BookmarkCheck,
  Camera,
  Cat,
  ChevronLeft,
  ChevronRight,
  Eye,
  Heart,
  MapPin,
  Sparkles,
  Star,
} from "lucide-react";
import { useState } from "react";

type Page = "cover" | "menu" | "flavor" | "effects" | "journal" | "catStory" | "ending";

const menuItems = [
  {
    label: "名称",
    value: "鸡尾酒小姐",
    note: "本指南唯一指定特调。",
  },
  {
    label: "色泽",
    value: "青绿色，清爽但不简单",
    note: "看起来明亮柔软，靠近后会发现层次很多。",
  },
  {
    label: "星座",
    value: "天秤座",
    note: "会照顾气氛，也会在心里偷偷权衡很久。",
  },
  {
    label: "MBTI",
    value: "ENFJ",
    note: "很会把别人放进心里，也需要被认真放进心里。",
  },
  {
    label: "口感",
    value: "开朗、有活力、好相处",
    note: "外人第一口常常会这么觉得。",
  },
  {
    label: "风味层次",
    value: "清爽、明亮、微甜，后劲很认真",
    note: "第一口是好相处，第二口是聪明和目标感，最后留下的是很难不惦记的柔软。",
  },
  {
    label: "推荐搭配",
    value: "小猫、萨摩耶、旅行、寿司郎",
    note: "再加很多很多不重要但开心的废话。",
  },
  {
    label: "饮用提醒",
    value: "请认真对待，请记得多夸她",
    note: "不要让她一直当老好人。",
  },
];

const surfaceFlavors = [
  {
    title: "小巧可爱",
    text: "第一眼会觉得她小小一只，讲话和表情都有很轻的可爱感。",
  },
  {
    title: "乐观开朗",
    text: "在人群里看起来很有精神，也很容易把气氛带得轻松一点。",
  },
  {
    title: "很有活力",
    text: "声调高高的，嗓门大大的，说话做事都很有劲头，像一杯冒泡的饮料。",
  },
  {
    title: "好相处",
    text: "她会照顾别人的感受，所以很多人都会觉得和她相处很舒服。",
  },
  {
    title: "厉害有目标感",
    text: "实习、工作、活动都做得非常好，目标感很强，想做到的事一定会做到。",
  },
  {
    title: "脾气温和",
    text: "大多数时候不太会把不开心直接丢出来，更像是先自己消化一下。",
  },
];

const hiddenFlavors = [
  {
    title: "嘴硬气泡",
    text: "嘴上说没事，但如果认真看，会发现那颗小气泡其实已经在杯底转了很久。",
  },
  {
    title: "姐姐感基酒",
    text: "知性、成熟、会照顾局面，但也会需要被照顾。",
  },
  {
    title: "内耗余韵",
    text: "遇到事情会逃避一下，也会在心里转很久。",
  },
  {
    title: "路痴甜味",
    text: "她目标感很强，但方向感有时会突然下线。那种认真走错路的样子，很可爱。",
  },
  {
    title: "撒娇小尾调",
    text: "有时候会撒娇像小朋友，有时候又努力地像大人。",
  },
  {
    title: "吐槽香气",
    text: "她认真吐槽的时候很生动，像气泡突然噼里啪啦冒出来，听着听着就会想笑。",
  },
];

const effectCards = [
  {
    title: "开始更认真记录生活",
    text: "看到一点可爱的东西，会想拍下来；遇到普通的一天，也开始觉得值得被保存；什么东西都想分享给对方",
    image: "/images/photo.png",
    rotate: "-rotate-6",
    tag: "记录副作用",
  },
  {
    title: "开始把未来写进日程",
    text: "不是突然变得很会计划，而是觉得有些事情可以慢慢做，有些路可以一起走。",
    image: "/images/work.png",
    rotate: "rotate-4",
    tag: "认真副作用",
  },
  {
    title: "她先照顾了我",
    text: "她会认真接住小猫的情绪，也会用很柔软的方式让小猫安心一点。",
    image: "/images/comfort.png",
    rotate: "-rotate-3",
    tag: "心软副作用",
    flip: {
      title: "我也想照顾她",
      text: "所以小猫也想学会在她累的时候，轻轻把她接住，而不是只让她照顾别人。",
      image: "/images/comfort2.png",
      tag: "心软副作用",
    },
  },
];

const journalEntries = [
  {
    date: "某一天",
    tag: "寿司郎",
    title: "转盘上的约会",
    text: "那天其实没有发生什么大事，只是一起吃了饭、说了很多废话。但我后来发现，我很喜欢这种没什么大事的时刻。",
  },
  {
    date: "某一天",
    tag: "小动物",
    title: "自动变软的瞬间",
    text: "她看到小猫的时候，整个人会自动变软。像是鸡尾酒里突然多了一颗很亮的小星星。",
  },
  {
    date: "某一天",
    tag: "萨摩耶",
    title: "白色快乐生物",
    text: "她喜欢萨摩耶的时候，会露出一种很直接的开心。那种开心很干净，很好记。",
  },
  {
    date: "某一天",
    tag: "聊天",
    title: "很多很多废话",
    text: "我们讲了很多不重要的话，但那些不重要的话，后来变成了很重要的部分。",
  },
  {
    date: "某几次旅行前",
    tag: "旅行计划",
    title: "她的小小攻略本",
    text: "每次出发前，她都会认真查路线、看地点、想安排。好像只是在做计划，但我后来发现，那其实是她让一段旅行变得安心又值得期待的方式。",
  },
];

const catStory = [
  {
    title: "第一站：潮汕",
    subtitle: "第一次一起旅游",
    text: "第一次真正一起出发，是去潮汕。那几天吃了很多很多好吃的东西，好像一整段旅行都被调成了热闹、鲜香、很满足的味道。小猫那时候发现，原来和鸡尾酒一起去一个地方，连吃饭都会变成很重要的回忆。",
  },
  {
    title: "第二站：日本",
    subtitle: "没有一起去，但去过同一个地方",
    text: "那次小猫和爸妈去了日本，过了几天，鸡尾酒也和朋友去了日本。虽然不是同一趟旅行，却像是在同一个地图上留下了两组脚印。后来想起来，会觉得这件事有点奇妙：我们没有并肩走在那里，但都曾经看过类似的街道、灯光和风景。",
  },
  {
    title: "第三站：清远",
    subtitle: "五一漂流",
    text: "五一去了清远，玩了漂流。那是一种很直接的开心：水花、尖叫、晒太阳、湿漉漉的衣服，还有那种不用想太多、只要一起往前冲的快乐。小猫觉得，这杯鸡尾酒有时候也很像漂流，明亮、有劲、会突然把人带进笑声里。",
  },
  {
    title: "第四站：青甘大环线",
    subtitle: "找了司机的“自驾游”",
    text: "青甘大环线像是一次很长很长的展开。路很远，风景很大，我们找了一个司机，像是半自驾一样一路往前。那几天的鸡尾酒不只是可爱，也很能适应旅途里的奔波和变化。小猫记得那些路，也记得她在路上的样子。",
  },
  {
    title: "第五站：珠海",
    subtitle: "北京实习期间的周末相聚",
    text: "那时候小猫在北京实习，能见面的时间并不多。珠海那次更像是从忙碌生活里偷出来的一个周末：短暂、具体、很珍贵。一起泡温泉的时候，会觉得距离和疲惫都暂时被热气泡软了。",
  },
  {
    title: "第六站：北京",
    subtitle: "她来北京",
    text: "后来鸡尾酒来了北京，小猫带她玩了一下这座自己正在生活的城市。北京突然不只是实习、通勤和工作，而多了一点可以分享给她的部分。好像把自己的生活地图摊开了一小块，说：你看，这里也可以有我们。",
  },
  {
    title: "第七站：云南腾冲",
    subtitle: "温泉和采茶",
    text: "腾冲那次有温泉，也有采茶。它不像一些旅行那么吵闹，更像是慢慢泡开的味道：山、热气、茶叶、还有一些很安静的时刻。小猫觉得，和鸡尾酒一起慢下来，也是一种很特别的幸福。",
  },
  {
    title: "第八站：深圳和广州",
    subtitle: "实习、找实习、同居日常",
    text: "后来到了深圳。她实习，小猫找实习，我们又去了广州。相比前面的旅行，这一段好像没有那么多景点和大事件，更多是一起生活：吃饭、出门、回来、聊天、各自忙自己的事。但小猫后来发现，最平淡的那一段，反而很幸福。",
  },
];

export function CocktailGuide() {
  const [page, setPage] = useState<Page>("cover");
  const [isOpening, setIsOpening] = useState(false);

  function openGuide() {
    if (isOpening) return;
    setIsOpening(true);
    window.setTimeout(() => {
      setPage("menu");
      setIsOpening(false);
    }, 980);
  }

  return (
    <main className="relative h-screen min-h-[760px] min-w-[1180px] overflow-hidden bg-cream text-ink">
      <AmbientDots />

      <AnimatePresence mode="wait">
        {page === "cover" ? (
          <CoverPage key="cover" isOpening={isOpening} onOpen={openGuide} />
        ) : page === "menu" ? (
          <MenuPage key="menu" onPrev={() => setPage("cover")} onNext={() => setPage("flavor")} />
        ) : page === "flavor" ? (
          <FlavorPage
            key="flavor"
            onPrev={() => setPage("menu")}
            onNext={() => setPage("effects")}
          />
        ) : page === "effects" ? (
          <EffectsPage
            key="effects"
            onPrev={() => setPage("flavor")}
            onNext={() => setPage("journal")}
          />
        ) : page === "journal" ? (
          <JournalPage
            key="journal"
            onPrev={() => setPage("effects")}
            onNext={() => setPage("catStory")}
          />
        ) : page === "catStory" ? (
          <CatStoryPage
            key="catStory"
            onPrev={() => setPage("journal")}
            onNext={() => setPage("ending")}
          />
        ) : (
          <EndingPage key="ending" onPrev={() => setPage("catStory")} />
        )}
      </AnimatePresence>
    </main>
  );
}

function CoverPage({
  isOpening,
  onOpen,
}: {
  isOpening: boolean;
  onOpen: () => void;
}) {
  return (
    <motion.section
      className="relative flex h-full items-center justify-center"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28 }}
    >
      <motion.h1
        className="absolute left-1/2 top-12 z-20 -translate-x-1/2 text-center text-[58px] font-bold leading-none text-ink drop-shadow-[0_12px_24px_rgba(78,143,126,0.12)]"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        鸡尾酒饮用指南
      </motion.h1>

      <motion.div
        className="absolute left-1/2 top-[51%] h-[600px] w-[1080px] -translate-x-1/2 -translate-y-1/2"
        style={{ perspective: 1400 }}
      >
        <motion.div
          className="h-full w-full origin-left overflow-hidden rounded-[34px]"
          animate={
            isOpening
              ? {
                  rotateY: -78,
                  x: -150,
                  scale: 0.98,
                  opacity: 0.28,
                  filter: "blur(1px)",
                }
              : {
                  rotateY: 0,
                  x: 0,
                  scale: 1,
                  opacity: 1,
                  filter: "blur(0px)",
                }
          }
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src="/images/first_page.png"
            alt="鸡尾酒饮用指南封面"
            width={1792}
            height={1024}
            priority
            className="h-full w-full object-contain"
          />
        </motion.div>
      </motion.div>

      <motion.button
        type="button"
        onClick={onOpen}
        disabled={isOpening}
        className="absolute bottom-[54px] left-1/2 z-20 inline-flex -translate-x-1/2 items-center gap-3 rounded-full border border-mint-200 bg-white/92 px-8 py-4 text-lg font-bold text-mint-700 shadow-soft transition hover:-translate-y-1 hover:bg-mint-50 disabled:cursor-wait"
        whileTap={{ scale: 0.96 }}
      >
        <BookOpen size={21} />
        打开指南
        <ChevronRight size={20} />
      </motion.button>

      {isOpening ? (
        <motion.div
          className="absolute bottom-[124px] left-1/2 z-20 -translate-x-1/2 rounded-full bg-mint-100 px-5 py-2 text-sm font-bold text-mint-700"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          正在翻开鸡尾酒的第一页...
        </motion.div>
      ) : null}
    </motion.section>
  );
}

function MenuPage({
  onPrev,
  onNext,
}: {
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <motion.section
      className="relative h-full overflow-y-auto"
      initial={{ opacity: 0, x: 42, scale: 0.985 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: -42 }}
      transition={{ duration: 0.62, ease: "easeOut" }}
    >
      <PageButton direction="prev" onClick={onPrev} />
      <PageButton direction="next" onClick={onNext} />

      <motion.div
        className="fixed left-24 top-16 z-20 h-[138px] w-[98px]"
        initial={{ opacity: 0, y: -18, rotate: -6 }}
        animate={{ opacity: 1, y: 0, rotate: -4 }}
        transition={{ delay: 0.35, duration: 0.55 }}
      >
        <Image
          src="/images/cat_action_1.png"
          alt="拿着放大镜的金渐层小猫"
          width={410}
          height={580}
          priority
          className="h-full w-full object-contain drop-shadow-[0_16px_22px_rgba(140,100,40,0.12)]"
        />
      </motion.div>

      <div className="mx-auto grid min-h-full w-[1180px] grid-cols-[500px_1fr] items-start gap-24 py-20">
        <motion.div
          className="sticky top-[210px] z-0 h-[390px] w-[540px] -translate-x-10"
          initial={{ rotate: -38, x: -70, y: 20, opacity: 0 }}
          animate={{ rotate: -30, x: 0, y: 0, opacity: 1 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute inset-0 rounded-[40px] bg-mint-200/30 blur-3xl" />
          <Image
            src="/images/menu.png"
            alt="鸡尾酒菜单插画"
            width={1792}
            height={1024}
            priority
            className="relative h-full w-full object-contain drop-shadow-[0_28px_42px_rgba(78,143,126,0.18)]"
          />
        </motion.div>

        <div className="relative z-10 rounded-[36px] bg-cream/72 p-6 backdrop-blur-[2px]">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-mint-200 bg-white/80 px-4 py-2 text-sm font-bold text-mint-700 shadow-sticker">
            <Sparkles size={16} />
            Chapter 01
          </div>

          <h1 className="text-[52px] font-bold leading-[1.05] text-ink">
            鸡尾酒
            <span className="block text-mint-700">专属酒单</span>
          </h1>

          <p className="mt-4 inline-flex rounded-full border border-mint-200 bg-white px-4 py-2 text-sm font-bold text-mint-700 shadow-sticker">
            今日特调：鸡尾酒小姐
          </p>

          <p className="mt-5 max-w-[620px] text-lg leading-8 text-muted">
            这一页不叫“基本信息”，更像一张只供应给小猫的特调酒单。
            先记录这杯鸡尾酒最容易被看见的味道，再把真正重要的隐藏风味慢慢打开。
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4">
            {menuItems.map((item, index) => (
              <motion.article
                key={item.label}
                className="group min-h-[148px] rounded-[22px] border border-mint-200 bg-white p-5 shadow-sticker"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.05 * index }}
                whileHover={{ y: -6 }}
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="rounded-full bg-mint-50 px-3 py-1 text-xs font-bold text-mint-700">
                    {item.label}
                  </span>
                  <Star
                    size={14}
                    className="text-mint-500 opacity-0 transition group-hover:opacity-100"
                  />
                </div>
                <h2 className="text-xl font-bold leading-snug text-ink">{item.value}</h2>
                <p className="mt-2 text-sm leading-7 text-muted">{item.note}</p>
              </motion.article>
            ))}
          </div>

          <div className="mb-20 mt-8 inline-flex items-center gap-3 rounded-full border border-blush bg-white/88 px-5 py-3 text-sm font-bold text-ink shadow-sticker">
            <Heart size={16} className="text-pink-500" />
            菜单备注：请慢慢饮用，不要敷衍。
          </div>
        </div>
      </div>
    </motion.section>
  );
}

function FlavorPage({
  onPrev,
  onNext,
}: {
  onPrev: () => void;
  onNext: () => void;
}) {
  const [mode, setMode] = useState<"surface" | "shaking" | "hidden">("surface");
  const [openFlavor, setOpenFlavor] = useState<string | null>(null);
  const [openSurfaceFlavor, setOpenSurfaceFlavor] = useState<string | null>(null);
  const revealed = mode !== "surface";

  function shakeCocktail() {
    if (mode === "surface") {
      setMode("shaking");
      window.setTimeout(() => setMode("hidden"), 900);
      return;
    }

    setOpenFlavor(null);
    setOpenSurfaceFlavor(null);
    setMode("surface");
  }

  return (
    <motion.section
      className="relative mx-auto flex h-full w-[1180px] items-center gap-20"
      initial={{ opacity: 0, x: 42, scale: 0.985 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: -42 }}
      transition={{ duration: 0.62, ease: "easeOut" }}
    >
      <PageButton direction="prev" onClick={onPrev} />
      <PageButton direction="next" onClick={onNext} />

      <div className="w-[500px]">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-mint-200 bg-white/80 px-4 py-2 text-sm font-bold text-mint-700 shadow-sticker">
          <Eye size={16} />
          Chapter 02
        </div>
        <h1 className="text-[56px] font-bold leading-[1.05] text-ink">
          风味分层
          <span className="block text-mint-700">{revealed ? "隐藏风味" : "外在风味"}</span>
        </h1>
        <p className="mt-6 text-lg leading-9 text-muted">
          第一层是别人看见的鸡尾酒：明亮、开朗、好像很好懂。
          但这杯酒真正特别的地方，需要小猫轻轻摇一摇，才会从杯底慢慢浮上来。
        </p>

        <div className="mt-8 flex items-center gap-5">
          <button
            type="button"
            onClick={shakeCocktail}
            className="inline-flex items-center gap-3 rounded-full border border-mint-200 bg-white px-7 py-4 text-lg font-bold text-mint-700 shadow-soft transition hover:-translate-y-1 hover:bg-mint-50"
          >
            <Sparkles size={20} />
            {revealed ? "倒回表层风味" : "摇一摇，查看隐藏风味"}
          </button>
          <motion.div
            className="h-[118px] w-[96px]"
            animate={{ rotate: mode === "shaking" ? [-8, 9, -7, 6, 0] : [-2, 2, -2] }}
            transition={{
              duration: mode === "shaking" ? 0.65 : 4,
              repeat: mode === "shaking" ? 0 : Infinity,
              ease: "easeInOut",
            }}
          >
            <Image
              src="/images/cat_shake.png"
              alt="正在摇酒的小猫"
              width={816}
              height={936}
              className="h-full w-full object-contain drop-shadow-[0_14px_20px_rgba(140,100,40,0.14)]"
            />
          </motion.div>
        </div>
      </div>

      <div className="relative h-[600px] flex-1">
        <FlavorCocktailStage mode={mode} />

        <AnimatePresence mode="wait">
          {mode === "surface" ? (
            <motion.div
              key="surface"
              className="absolute inset-0 z-10"
              onClick={() => setOpenSurfaceFlavor(null)}
              initial={{ opacity: 0, filter: "blur(8px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.94, filter: "blur(8px)" }}
              transition={{ duration: 0.45 }}
            >
              {surfaceFlavors.map((flavor, index) => (
                <HiddenFlavorBubble
                  key={flavor.title}
                  index={index}
                  item={flavor}
                  open={openSurfaceFlavor === flavor.title}
                  variant="surface"
                  onClick={() =>
                    setOpenSurfaceFlavor((current) =>
                      current === flavor.title ? null : flavor.title,
                    )
                  }
                />
              ))}
            </motion.div>
          ) : mode === "hidden" ? (
            <motion.div
              key="hidden"
              className="absolute inset-0 z-10"
              onClick={() => setOpenFlavor(null)}
              initial={{ opacity: 0, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.94, filter: "blur(8px)" }}
              transition={{ duration: 0.5 }}
            >
              {hiddenFlavors.map((item, index) => (
                <HiddenFlavorBubble
                  key={item.title}
                  item={item}
                  index={index}
                  open={openFlavor === item.title}
                  variant="hidden"
                  onClick={() =>
                    setOpenFlavor((current) =>
                      current === item.title ? null : item.title,
                    )
                  }
                />
              ))}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}

function EffectsPage({
  onPrev,
  onNext,
}: {
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <motion.section
      className="relative mx-auto flex h-full w-[1180px] items-center gap-16"
      initial={{ opacity: 0, x: 42, scale: 0.985 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: -42 }}
      transition={{ duration: 0.62, ease: "easeOut" }}
    >
      <PageButton direction="prev" onClick={onPrev} />
      <PageButton direction="next" onClick={onNext} />

      <div className="w-[390px]">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-mint-200 bg-white/80 px-4 py-2 text-sm font-bold text-mint-700 shadow-sticker">
          <Heart size={16} />
          Chapter 03
        </div>
        <h1 className="text-[56px] font-bold leading-[1.05] text-ink">
          饮用后的
          <span className="block text-mint-700">副作用</span>
        </h1>
        <p className="mt-6 text-lg leading-9 text-muted">
          鸡尾酒的后劲不是让人晕乎乎，而是让小猫开始把普通日子也认真收好。
          有些变化很轻，但会在生活里慢慢留下味道。
        </p>
      </div>

      <div className="grid flex-1 grid-cols-3 gap-5">
        {effectCards.map((card, index) => (
          card.flip ? (
            <FlipEffectCard key={card.title} card={card} index={index} />
          ) : (
            <motion.article
              key={card.title}
              className="rounded-[32px] border border-mint-200 bg-white/88 p-5 shadow-soft"
              initial={{ opacity: 0, y: 30, rotate: index % 2 === 0 ? -3 : 3 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ delay: index * 0.12, duration: 0.55, ease: "easeOut" }}
              whileHover={{ y: -8 }}
            >
              <div className={`mx-auto h-[280px] w-full overflow-hidden rounded-[28px] bg-cream ${card.rotate}`}>
                <Image
                  src={card.image}
                  alt={card.title}
                  width={1024}
                  height={1024}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="mt-7">
                <span className="rounded-full bg-mint-50 px-3 py-1 text-xs font-bold text-mint-700">
                  {card.tag}
                </span>
                <h2 className="mt-4 text-2xl font-bold leading-snug text-ink">{card.title}</h2>
                <p className="mt-3 text-sm leading-7 text-muted">{card.text}</p>
              </div>
            </motion.article>
          )
        ))}
      </div>
    </motion.section>
  );
}

function FlipEffectCard({
  card,
  index,
}: {
  card: (typeof effectCards)[number];
  index: number;
}) {
  const [flipped, setFlipped] = useState(false);
  const face = flipped && card.flip ? card.flip : card;

  return (
    <motion.button
      type="button"
      onClick={() => setFlipped((value) => !value)}
      className="relative h-full min-h-[560px] rounded-[32px] border border-mint-200 bg-white/88 p-5 text-left shadow-soft [perspective:1200px]"
      initial={{ opacity: 0, y: 30, rotate: index % 2 === 0 ? -3 : 3 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ delay: index * 0.12, duration: 0.55, ease: "easeOut" }}
      whileHover={{ y: -8 }}
    >
      <motion.div
        className="h-full"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.55, ease: "easeInOut" }}
        style={{ transformStyle: "preserve-3d" }}
      >
        <EffectCardFace card={card} rotate={card.rotate} />
        {card.flip ? (
          <EffectCardFace card={card.flip} rotate="rotate-3" back />
        ) : null}
      </motion.div>
      <span className="absolute bottom-4 right-5 rounded-full bg-mint-50 px-3 py-1 text-xs font-bold text-mint-700">
        点击翻面
      </span>
      <span className="sr-only">{face.title}</span>
    </motion.button>
  );
}

function EffectCardFace({
  card,
  rotate,
  back = false,
}: {
  card: {
    title: string;
    text: string;
    image: string;
    tag: string;
  };
  rotate: string;
  back?: boolean;
}) {
  return (
    <div
      className={`absolute inset-5 rounded-[26px] bg-white [backface-visibility:hidden] ${
        back ? "[transform:rotateY(180deg)]" : ""
      }`}
    >
      <div className={`mx-auto h-[280px] w-full overflow-hidden rounded-[28px] bg-cream ${rotate}`}>
        <Image
          src={card.image}
          alt={card.title}
          width={1024}
          height={1024}
          className="h-full w-full object-contain"
        />
      </div>
      <div className="mt-7">
        <span className="rounded-full bg-mint-50 px-3 py-1 text-xs font-bold text-mint-700">
          {card.tag}
        </span>
        <h2 className="mt-4 text-2xl font-bold leading-snug text-ink">{card.title}</h2>
        <p className="mt-3 text-sm leading-7 text-muted">{card.text}</p>
      </div>
    </div>
  );
}

function JournalPage({
  onPrev,
  onNext,
}: {
  onPrev: () => void;
  onNext: () => void;
}) {
  const [eggClicks, setEggClicks] = useState(0);
  const [showEgg, setShowEgg] = useState(false);

  function handleJournalImageClick() {
    setEggClicks((current) => {
      const next = current + 1;

      if (next >= 2) {
        setShowEgg(true);
        return 0;
      }

      window.setTimeout(() => setEggClicks(0), 900);
      return next;
    });
  }

  return (
    <motion.section
      className="relative h-full overflow-y-auto"
      initial={{ opacity: 0, x: 42, scale: 0.985 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: -42 }}
      transition={{ duration: 0.62, ease: "easeOut" }}
    >
      <PageButton direction="prev" onClick={onPrev} />
      <PageButton direction="next" onClick={onNext} />

      <div className="mx-auto flex min-h-full w-[1180px] items-start gap-14 py-20">
        <div className="sticky top-20 w-[360px]">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-mint-200 bg-white/80 px-4 py-2 text-sm font-bold text-mint-700 shadow-sticker">
            <Camera size={16} />
            Chapter 04
          </div>
          <h1 className="text-[56px] font-bold leading-[1.05] text-ink">
            观察
            <span className="block text-mint-700">日志</span>
          </h1>
          <button
            type="button"
            aria-label="观察日志插画"
            onClick={handleJournalImageClick}
            className="mt-8 block h-[240px] w-[330px] -rotate-6 overflow-hidden rounded-[30px] border border-mint-200 bg-white shadow-soft outline-none transition hover:-translate-y-1 hover:rotate-[-4deg] focus-visible:ring-4 focus-visible:ring-mint-200"
          >
            <Image
              src="/images/observe.png"
              alt="观察日志插画"
              width={1024}
              height={768}
              className="h-full w-full object-cover"
            />
          </button>
        </div>

        <div className="relative flex-1 pb-20">
          <div className="absolute left-8 top-8 h-[calc(100%-5rem)] w-px bg-mint-200" />
          <div className="space-y-5 pl-16">
            {journalEntries.map((entry, index) => (
              <motion.article
                key={entry.title}
                className="relative rounded-[28px] border border-mint-200 bg-white/90 p-6 shadow-sticker"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1, duration: 0.45 }}
                whileHover={{ x: 6 }}
              >
                <span className="absolute -left-[48px] top-8 flex h-8 w-8 items-center justify-center rounded-full border-4 border-cream bg-mint-300 text-xs font-bold text-mint-700">
                  {index + 1}
                </span>
                <div className="mb-3 flex items-center gap-3">
                  <span className="rounded-full bg-mint-50 px-3 py-1 text-xs font-bold text-mint-700">
                    {entry.date}
                  </span>
                  <span className="rounded-full bg-blush/40 px-3 py-1 text-xs font-bold text-ink">
                    {entry.tag}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-ink">{entry.title}</h2>
                <p className="mt-3 text-base leading-8 text-muted">{entry.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showEgg ? (
          <motion.div
            className="fixed inset-0 z-40 flex items-center justify-center bg-ink/18 px-8 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowEgg(false)}
          >
            <motion.div
              className="relative grid w-[720px] grid-cols-[300px_1fr] items-center gap-8 rounded-[38px] border border-mint-200 bg-white p-8 shadow-soft"
              initial={{ opacity: 0, scale: 0.86, rotate: -3, y: 18 }}
              animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, rotate: 2, y: 12 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="h-[280px] overflow-hidden rounded-[30px] bg-cream">
                <Image
                  src="/images/egg.png"
                  alt="隐藏彩蛋插画"
                  width={1024}
                  height={1024}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-mint-50 px-4 py-2 text-sm font-bold text-mint-700">
                  <Sparkles size={16} />
                  隐藏附录
                </div>
                <h2 className="text-4xl font-bold leading-tight text-ink">
                  小猫屁屁
                  <span className="block text-mint-700">已被发现</span>
                </h2>
                <p className="mt-5 text-base leading-8 text-muted">
                  本附录只给认真观察到第二下的人看。鸡尾酒认证：这是小猫的重要附属资产。
                </p>
                <button
                  type="button"
                  onClick={() => setShowEgg(false)}
                  className="mt-7 rounded-full border border-mint-200 bg-white px-5 py-3 text-sm font-bold text-mint-700 shadow-sticker transition hover:-translate-y-1 hover:bg-mint-50"
                >
                  收起来
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.section>
  );
}

function CatStoryPage({
  onPrev,
  onNext,
}: {
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <motion.section
      className="relative h-full overflow-y-auto"
      initial={{ opacity: 0, x: 42, scale: 0.985 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: -42 }}
      transition={{ duration: 0.62, ease: "easeOut" }}
    >
      <PageButton direction="prev" onClick={onPrev} />
      <PageButton direction="next" onClick={onNext} />

      <div className="mx-auto flex min-h-full w-[1180px] items-start gap-16 py-20">
        <div className="sticky top-20">
          <div className="relative h-[590px] w-[480px] -rotate-3 overflow-hidden rounded-[38px] border border-mint-200 bg-white shadow-soft">
            <Image
              src="/images/traval.png"
              alt="小猫与鸡尾酒旅行插画"
              width={1024}
              height={1024}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="flex-1 pb-20">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-mint-200 bg-white/80 px-4 py-2 text-sm font-bold text-mint-700 shadow-sticker">
            <Cat size={16} />
            Chapter 05
          </div>
          <h1 className="text-[56px] font-bold leading-[1.05] text-ink">
            小猫与
            <span className="block text-mint-700">鸡尾酒</span>
          </h1>

          <div className="relative mt-8">
            <div className="absolute left-8 top-8 h-[calc(100%-4rem)] w-px bg-mint-200" />
            <div className="space-y-5 pl-16">
            {catStory.map((item, index) => (
              <motion.article
                key={item.title}
                className="relative rounded-[28px] border border-mint-200 bg-white/92 p-6 shadow-sticker"
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.45 }}
                whileHover={{ y: -6 }}
              >
                <span className="absolute -left-[48px] top-8 flex h-9 w-9 items-center justify-center rounded-full border border-mint-200 bg-white text-sm font-bold text-mint-700 shadow-sticker">
                  {index + 1}
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-2xl font-bold text-ink">{item.title}</h2>
                  <span className="rounded-full bg-blush/45 px-3 py-1 text-sm font-bold text-rose-700">
                    {item.subtitle}
                  </span>
                </div>
                <p className="mt-4 text-base leading-8 text-muted">{item.text}</p>
              </motion.article>
            ))}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

function EndingPage({ onPrev }: { onPrev: () => void }) {
  const [saved, setSaved] = useState(false);

  return (
    <motion.section
      className="relative mx-auto flex h-full w-[1180px] items-center justify-center"
      initial={{ opacity: 0, x: 42, scale: 0.985 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: -42 }}
      transition={{ duration: 0.62, ease: "easeOut" }}
    >
      <PageButton direction="prev" onClick={onPrev} />

      <div className="relative grid w-[960px] grid-cols-[360px_1fr] items-center gap-12 rounded-[46px] border border-mint-200 bg-white/78 p-12 shadow-soft">
        <div className="h-[360px] w-[360px] rotate-3 overflow-hidden rounded-[36px] bg-cream">
          <Image
            src="/images/love.png"
            alt="未完待续插画"
            width={1024}
            height={1024}
            className="h-full w-full object-cover"
          />
        </div>

        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-mint-200 bg-white px-4 py-2 text-sm font-bold text-mint-700 shadow-sticker">
            <BookmarkCheck size={16} />
            Final Page
          </div>
          <h1 className="text-[58px] font-bold leading-[1.05] text-ink">
            未完
            <span className="block text-mint-700">待续</span>
          </h1>
          <div className="mt-7 space-y-4 text-xl leading-10 text-muted">
            <p>这份指南不是写完就结束的东西。</p>
            <p>因为关于鸡尾酒，小猫好像总还能发现新的味道。</p>
            <p>所以后面的部分，想慢慢和你一起补上。</p>
          </div>

          <button
            type="button"
            onClick={() => setSaved(true)}
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-mint-300 px-8 py-4 text-lg font-bold text-ink shadow-soft transition hover:-translate-y-1 hover:bg-mint-200"
          >
            <Heart size={20} />
            加入长期收藏
          </button>

          {saved ? (
            <motion.div
              className="mt-6 w-fit rounded-full border border-mint-200 bg-white px-5 py-3 font-bold text-mint-700 shadow-sticker"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
            >
              已加入金渐层小猫的长期收藏。
            </motion.div>
          ) : null}
        </div>
      </div>
    </motion.section>
  );
}

function FlavorCocktailStage({
  mode,
}: {
  mode: "surface" | "shaking" | "hidden";
}) {
  const src =
    mode === "surface"
      ? "/images/crocktail_withExpression.png"
      : mode === "shaking"
        ? "/images/shaking.png"
        : "/images/shaked.png";

  const opacity = mode === "shaking" ? 0.9 : 0.28;

  return (
    <motion.div
      className="pointer-events-none absolute left-[20%] top-[10%] z-0 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2"
      animate={
        mode === "shaking"
          ? {
              rotate: [-4, 5, -6, 4, -3, 0],
              scale: [1, 1.04, 1.02, 1.05, 1],
            }
          : { rotate: 0, scale: 1 }
      }
      transition={{ duration: 0.72, ease: "easeInOut" }}
    >
      <div className="absolute inset-2 rounded-full bg-mint-100/50 blur-3xl" />
          <AnimatePresence mode="wait">
        <motion.div
          key={src}
          className="relative h-full w-full"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.35 }}
        >
          <Image
            src={src}
            alt={
              mode === "surface"
                ? "外在风味鸡尾酒"
                : mode === "hidden"
                  ? "摇晃后的鸡尾酒"
                  : "摇晃中的鸡尾酒"
            }
            width={900}
            height={900}
            className="h-full w-full object-contain drop-shadow-[0_24px_36px_rgba(78,143,126,0.16)]"
          />
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

function FlavorBubble({
  text,
  index,
  variant,
}: {
  text: string;
  index: number;
  variant: "surface" | "hidden";
}) {
  const positions = [
    "left-[44%] top-[9%]",
    "left-[14%] top-[26%]",
    "left-[66%] top-[29%]",
    "left-[19%] top-[58%]",
    "left-[58%] top-[61%]",
    "left-[39%] top-[77%]",
  ];

  return (
    <motion.div
      className={`absolute ${positions[index]} rounded-full border px-7 py-5 text-xl font-bold shadow-sticker ${
        variant === "surface"
          ? "border-mint-200 bg-white text-ink"
          : "border-mint-300 bg-mint-50 text-mint-700"
      }`}
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 3.5 + index * 0.3, repeat: Infinity, ease: "easeInOut" }}
    >
      {text}
    </motion.div>
  );
}

function HiddenFlavorBubble({
  item,
  index,
  open,
  variant = "hidden",
  onClick,
}: {
  item: { title: string; text: string };
  index: number;
  open: boolean;
  variant?: "surface" | "hidden";
  onClick: () => void;
}) {
  const positions = [
    "left-[42%] top-[4%]",
    "left-[8%] top-[22%]",
    "left-[66%] top-[24%]",
    "left-[13%] top-[58%]",
    "left-[56%] top-[60%]",
    "left-[37%] top-[78%]",
  ];

  return (
    <motion.button
      type="button"
      onClick={(event) => {
        event.stopPropagation();
        onClick();
      }}
      className={`absolute ${positions[index]} max-w-[260px] rounded-[28px] border px-6 py-4 text-left font-bold shadow-sticker ${
        variant === "surface"
          ? "border-mint-200 bg-white/94 text-ink"
          : "border-mint-300 bg-white/94 text-mint-700"
      }`}
      initial={{ opacity: 0, scale: 0.88, y: 18 }}
      animate={{
        opacity: 1,
        scale: open ? 1.05 : 1,
        y: open ? -4 : 0,
        zIndex: open ? 20 : 1,
      }}
      transition={{
        opacity: { delay: index * 0.06, duration: 0.35 },
        scale: { duration: 0.22 },
        y: { duration: 0.22 },
      }}
    >
      <motion.span
        className="block"
        animate={open ? { y: 0 } : { y: [0, -5, 0] }}
        transition={
          open
            ? { duration: 0.2 }
            : { duration: 3.5 + index * 0.3, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <span className="block text-lg">{item.title}</span>
        <AnimatePresence>
          {open ? (
            <motion.span
              className="mt-3 block border-t border-mint-100 pt-3 text-sm font-normal leading-7 text-muted"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
            >
              {item.text}
            </motion.span>
          ) : (
            <span className="mt-2 block text-xs font-normal text-muted">点击展开</span>
          )}
        </AnimatePresence>
      </motion.span>
    </motion.button>
  );
}

function PageButton({
  direction,
  onClick,
}: {
  direction: "prev" | "next";
  onClick: () => void;
}) {
  const isPrev = direction === "prev";
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ x: isPrev ? -4 : 4, scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      className={`fixed top-1/2 z-30 flex -translate-y-1/2 items-center gap-2 rounded-full border border-mint-200 bg-white/92 px-5 py-3 text-sm font-bold text-mint-700 shadow-soft ${
        isPrev ? "left-3" : "right-3"
      }`}
    >
      {isPrev ? <ChevronLeft size={18} /> : null}
      {isPrev ? "上一页" : "下一页"}
      {!isPrev ? <ChevronRight size={18} /> : null}
    </motion.button>
  );
}

function AmbientDots() {
  return (
    <div className="pointer-events-none absolute inset-0">
      {[
        ["left-[8%] top-[16%]", "h-5 w-5 bg-mint-100"],
        ["left-[86%] top-[20%]", "h-4 w-4 bg-blush"],
        ["left-[78%] top-[72%]", "h-6 w-6 bg-lemon"],
        ["left-[14%] top-[78%]", "h-4 w-4 bg-lavender"],
        ["left-[48%] top-[10%]", "h-3 w-3 bg-mint-200"],
      ].map(([position, style], index) => (
        <motion.span
          key={position}
          className={`absolute rounded-full ${position} ${style}`}
          animate={{ y: [0, -12, 0], opacity: [0.5, 0.95, 0.5] }}
          transition={{
            duration: 4.4 + index * 0.7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
