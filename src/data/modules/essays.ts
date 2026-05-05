/**
 * ==========================================
 * 3. 随笔页面配置 (/essays)
 * ==========================================
 * ⚠️ 注意：数组中最前面的内容会显示在页面最上方（最新内容）
 */
export const essayData = [
  {
    id: 1,
    type: "text", // 纯文字类型
    date: "2026.05.01",
    content: "今天把博客的基础框架搭好了。采用了我最喜欢的复古漫游风格，紫粉色的霓虹灯光效真的很迷人。接下来要开始整理一下过去的作品和照片了，希望能坚持写下去。",
    likes: 12,
  },
  {
    id: 2,
    type: "image", // 图文类型
    date: "2026.04.28",
    content: "上周末去看了赛博朋克主题的艺术展，现场的灯光布置太有感觉了，随便一拍都是大片。给大家分享几张我最喜欢的机位。",
    // 本地图片示例："/images/essays/photo1.jpg" (文件放在 public/images/essays/ 下)
    imageUrl: "https://images.unsplash.com/photo-1554629947-334ff61d85dc?q=80&w=800&auto=format&fit=crop",
    likes: 45,
  },
  {
    id: 3,
    type: "link", // 链接分享类型
    date: "2026.04.25",
    content: "发现了一个非常棒的复古游戏 UI 设计资源库，里面有很多 8-bit 和 16-bit 风格的精灵图和音效，做独立游戏或者复古网页绝对用得上！",
    linkInfo: {
      title: "Retro Game Assets Archive",
      url: "https://example.com/retro-assets",
      domain: "example.com"
    },
    likes: 8,
  },
  {
    id: 4,
    type: "video", // 视频文字类型
    date: "2026.04.20",
    content: "最近在学习用 Blender 做复古电视机的建模，加了扫描线和噪点材质，渲染出来的短片终于有点内味了。📺✨",
    // 本地视频示例："/videos/essays/video1.mp4" (文件放在 public/videos/essays/ 下)
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", 
    likes: 32,
  },
];
