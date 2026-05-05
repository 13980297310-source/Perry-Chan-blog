/**
 * ==========================================
 * 4. 收藏夹页面配置 (/bookmarks)
 * ==========================================
 * 顶部过滤器标签（必须与下面数据的 category 对应）
 */
export const bookmarkCategories = ["All", "Design", "Development", "Inspiration", "Tools"];

export const bookmarkData = [
  {
    id: 1,
    title: "Godly Website",
    description: "Astronomically good web design inspiration from all over the internet.",
    url: "https://godly.website",
    category: "Inspiration",
    isFeatured: true, // 设置为 true 会有闪烁的 Featured 标签
  },
  {
    id: 2,
    title: "Tailwind CSS",
    description: "Rapidly build modern websites without ever leaving your HTML.",
    url: "https://tailwindcss.com/",
    category: "Development",
    isFeatured: false,
  },
  {
    id: 3,
    title: "Vaporwave Text Generator",
    description: "Generate ｖａｐｏｒｗａｖｅ ｔｅｘｔ easily.",
    url: "https://lingojam.com/VaporwaveTextGenerator",
    category: "Tools",
    isFeatured: true,
  }
];
