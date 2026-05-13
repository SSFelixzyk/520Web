# 实现拆分建议

## 技术方向

后续实现建议：

- Next.js
- React
- Tailwind CSS
- Framer Motion
- TypeScript

页面先做一个版本，但结构上预留公开版 / 自用版的拆分能力。

## 核心原则

- 内容和组件分离。
- 图片路径集中管理。
- 真实照片不要写死在组件里。
- 私密内容不要放进公开数据文件。
- 页面视觉以白色为主，交互负责制造小惊喜。

## 推荐目录结构

```text
src/
  app/
    page.tsx
    layout.tsx
    globals.css
  components/
    CoverSection.tsx
    ProfileCards.tsx
    FlavorComparison.tsx
    SideEffects.tsx
    ObservationTimeline.tsx
    CatStory.tsx
    EndingSection.tsx
    FloatingDecorations.tsx
    EasterEgg.tsx
  data/
    public-content.ts
    private-content.example.ts
    site-config.ts
  lib/
    content.ts
  types/
    content.ts
public/
  images/
    cocktail-main.png
    ...
```

## 公开版 / 自用版拆分

先做一个版本，但按数据文件拆分。

推荐：

```ts
// site-config.ts
export const siteConfig = {
  mode: "public",
};
```

公开版内容：

```text
src/data/public-content.ts
```

特点：

- 不放真实照片。
- 不放真实姓名、地点、学校、公司。
- 使用插画或 placeholder。
- 文案保留完整，但不包含过于私密的信息。

私密版示例：

```text
src/data/private-content.example.ts
```

特点：

- 只作为模板。
- 真实内容可以后续本地创建 `private-content.ts`。
- `private-content.ts` 应该加入 `.gitignore`，避免开源时提交。

## 内容数据结构建议

### 基本资料

```ts
type ProfileItem = {
  label: string;
  value: string;
  hiddenNote?: string;
  icon?: string;
};
```

### 观察日志

```ts
type Observation = {
  date: string;
  title: string;
  description: string;
  tag: string;
  image: string;
  privateNote?: string;
};
```

### 小猫故事

```ts
type StoryCard = {
  title: string;
  text: string;
  image?: string;
  easterEgg?: boolean;
};
```

## 交互模块

建议组件级拆分：

- `ExpandableCard`：点击展开隐藏文案。
- `MotionSection`：章节滚动进入淡入。
- `FloatingDecorations`：背景气泡、星星、小爱心。
- `EasterEgg`：小猫屁屁彩蛋。
- `SaveButton`：结尾收藏按钮。

## 小屁彩蛋实现建议

不要直接放在主线文案中。

触发方式候选：

1. 连续点击小猫贴纸 3 次。
2. 长按小猫卡片。
3. 结尾收藏后有小概率出现。

推荐第 1 种，因为可控、可发现、不会打断主线。

显示文案：

```text
隐藏附录：
本猫的屁屁似乎也是本指南的重要附属资产。
```

## 后续编码顺序建议

1. 初始化 Next.js + Tailwind。
2. 建立数据结构和公开内容。
3. 完成静态页面布局。
4. 加入 Framer Motion 的轻微动效。
5. 加入卡片展开和时间线。
6. 加入结尾收藏反馈。
7. 加入小屁隐藏彩蛋。
8. 做手机端和桌面端视觉检查。
9. 再考虑私密版数据替换。

## 开源注意事项

如果后续要开源：

- 不提交真实照片。
- 不提交私密数据文件。
- 不写真实姓名、学校、公司、详细地点。
- `private-content.ts` 加入 `.gitignore`。
- README 中说明用户可以复制 `private-content.example.ts` 自行替换。
