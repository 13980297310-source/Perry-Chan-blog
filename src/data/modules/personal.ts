/**
 * ==========================================
 * 1. 首页个人信息配置
 * ==========================================
 */
export const personalInfo = {
  name: "Perry",
  // 头像图片：放在 public/images/home 文件夹下，填入相对 public 的路径
  avatarUrl: "/images/home/Avatar.png", 
  title: "You can't bribe the door",
  subtitle: "on the way to sky.",
  location: {
    city: "Chengdu, CN",
    temp: "22°C", // 默认占位温度（页面已接入真实接口）
    weather: "Cloudy" // 默认占位天气
  },
  nowPlaying: {
    song: "This Is The Day",
    artist: "The The",
    // 专辑封面图片：放在 public/images/covers/ 下
    albumCover: "/images/covers/albumCover.jpg",
    // 音乐文件路径：放在 public/audio/bgm/ 下
    audioUrl: "/audio/bgm/This Is The Day.mp3"
  },
  socials: {
    bilibili: "https://space.bilibili.com/690015083?spm_id_from=333.788.0.0",
    steam: "https://steamcommunity.com/profiles/76561199245363816/",
  }
};
