# lovelq

静态首页，纯 HTML/CSS/JS，无任何依赖。

- 直接双击 `index.html` 即可预览
- 点击/触摸屏幕会弹出小爱心（`js/love.js`，已改为 pointerdown 触发，手机和电脑都能用）
- 左上角有音乐转圈按钮，点击可暂停 / 播放背景音乐（循环播放）；按住可以自由拖动，松手后自动吸附回屏幕最左边（纵向位置保留）
- 进入首页时标题被一层半透明模糊遮罩盖住，上方有一只手指反复「点两下 → 停一会」；点遮罩（或按 Enter / 空格 / Esc）后遮罩以粒子散开，露出文字
- 背景还有缓慢上浮的淡爱心；键盘 `Enter` / `空格` 也能触发
- 标题下方有纪念日计时（默认从 2026-10-01 起算，文案会自动写「已经过去 / 还有」）
- 首页右上角「相册」以浮层方式打开图片页：音乐不会中断
- 首页右上角「菜谱」在新标签页打开外部菜谱站（对方设了 `X-Frame-Options: SAMEORIGIN`，无法用 iframe 内嵌）
- 首页右上角「zlib」在新标签页打开 `https://getzlib.com/`（Z-Library 入口导航站，未做内嵌）
- 首页右上角「人生指南」以浮层内嵌外部站点（`https://eternity4719.github.io/HowToLiveBetter/`，无 `X-Frame-Options`，可内嵌），右上角有「返回」按钮，音乐不中断
- 左下 / 右下角固定两张小图（`image/haimianbaobao.png`、`image/xiaowo.png`），宽度按屏宽百分比自适应：左侧约 30vw（封顶 400px），右侧约 20vw（封顶 280px）
- 响应式，适配手机与桌面

## 背景音乐

音频地址在 `index.html` 的 `<audio id="bgm">` 上：

```html
<audio id="bgm" src="https://zccai.dpdns.org/music/zouzou_lironghao.m4a" loop preload="auto"></audio>
```

- `loop` 循环播放；`.m4a` 在 Chrome / Edge / Safari 上可直接播放（Firefox 取决于系统解码器）
- 浏览器默认禁止「带声音自动播放」，所以首次打开需要点一下页面（或点左上角图标）才会开始
- 播放时唱片转圈（♪ 跟着一起转），暂停时停转并显示播放三角 ▶
- 打开相册用的是同页 iframe 浮层，没有卸载页面，所以音乐能一直播

> 这是静态多页面站点能做到的程度：如果直接跳到另一个 HTML 页面，音乐一定会停（浏览器不提供跨页面保活）。要跨页面不断音，只能改成单页应用（SPA）。

## 图片相册

图片地址写在 `js/photos.js` 的 `PHOTOS` 数组里，一行一个：

```js
window.PHOTOS = [
  'https://example.com/1.jpg',
  'images/2.jpg',
];
```

- 数量不限，只加载用到的图片
- 手机宽度自适应（横图铺满屏幕），可左右滑动；电脑最大宽度 1080px，图片保持宽高比
- 自动每 4.5 秒切换（打乱顺序），切换效果随机；也可用箭头 / 键盘 ← → 切换
