import { SiSteam, SiBilibili } from "react-icons/si";
import { FiCloudDrizzle, FiSun, FiCloud, FiCloudRain, FiCloudLightning, FiCloudSnow } from "react-icons/fi";
import Image from "next/image";
import { personalInfo } from "@/data/modules/personal";
import NowPlayingCard from "@/components/NowPlayingCard";

// 接入开源的高精度气象接口 (Open-Meteo)
async function getChengduWeather() {
  try {
    // 成都经纬度：纬度 30.6667, 经度 104.0667
    const res = await fetch('https://api.open-meteo.com/v1/forecast?latitude=30.6667&longitude=104.0667&current_weather=true', { 
      next: { revalidate: 1800 } // 每半小时重新获取一次
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data.current_weather;
  } catch (e) {
    return null;
  }
}

// 将国际气象代码映射为天气描述和图标
function getWeatherInfo(code: number) {
  if (code === 0) return { desc: "Clear sky", icon: FiSun };
  if (code <= 3) return { desc: "Cloudy", icon: FiCloud };
  if (code <= 48) return { desc: "Fog", icon: FiCloud };
  if (code <= 67) return { desc: "Rain", icon: FiCloudRain };
  if (code <= 77) return { desc: "Snow", icon: FiCloudSnow };
  if (code <= 99) return { desc: "Storm", icon: FiCloudLightning };
  return { desc: "Unknown", icon: FiCloud };
}

export default async function Home() {
  // 获取真实天气数据
  const weatherData = await getChengduWeather();
  const temp = weatherData ? `${Math.round(weatherData.temperature)}°C` : personalInfo.location.temp;
  const weatherInfo = weatherData ? getWeatherInfo(weatherData.weathercode) : { desc: personalInfo.location.weather, icon: FiCloudDrizzle };
  const WeatherIcon = weatherInfo.icon;

  return (
    <div className="flex flex-col gap-12 animate-fade-in relative">
      
      {/* 巨型背景水印文字 (文字嵌套与错位) */}
      <div className="absolute top-0 left-0 -z-10 overflow-hidden w-full h-full pointer-events-none select-none opacity-20 flex flex-col justify-start items-start">
        <span className="text-[8rem] md:text-[12rem] font-black text-retro-purple/30 leading-none -ml-10 whitespace-nowrap transform -rotate-2">
          SYSTEM_ONLINE
        </span>
        <span className="text-[6rem] md:text-[10rem] font-black text-transparent leading-none ml-10 whitespace-nowrap transform rotate-1 outline-text" style={{ WebkitTextStroke: '2px var(--retro-blue)'}}>
          WANDERER
        </span>
      </div>

      {/* 头部介绍区 */}
      <section className="flex flex-col md:flex-row items-start md:items-center justify-between gap-12 mt-12 relative z-10">
        <div className="flex-1 flex flex-col justify-center space-y-6 relative order-2 md:order-1 mt-8 md:mt-0">
          {/* 装饰线条 */}
          <div className="absolute -top-6 -left-4 w-12 h-12 border-t-4 border-l-4 border-retro-pink opacity-50"></div>
          
          <h1 
            className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter text-retro-text relative z-10 leading-tight"
            style={{ textShadow: "4px 4px 0px var(--retro-purple), 8px 8px 0px rgba(157,78,221,0.3)" }}
          >
            {personalInfo.name}'s <br className="md:hidden" />blog.
          </h1>
          
          {/* 极简动效文字块 (次级视觉层级，与主标题呼应) */}
          <div className="relative inline-block mt-4 md:mt-6 animate-float-skew self-start">
            {/* 纯色错位底边 */}
            <div className="absolute inset-0 bg-retro-purple/20 translate-x-2 translate-y-2 -z-10"></div>
            
            {/* 主容器：缩小内边距和整体尺寸 */}
            <div className="bg-retro-text px-4 md:px-5 py-2 md:py-3 relative z-10 border-l-4 border-retro-blue shadow-[2px_2px_0px_0px_rgba(0,0,0,0.3)]">
              {/* 副标题：使用斜体和相同的文字阴影特效 */}
              <p 
                className="text-lg md:text-2xl text-retro-bg font-black italic tracking-wide mb-1 md:mb-2 leading-snug" 
                style={{ textShadow: "2px 2px 0px var(--retro-purple), -1px -1px 0px var(--retro-blue)" }}
              >
                {personalInfo.title}
              </p>
              
              {/* 小字说明：减小字号，保持深色底 */}
              <div className="bg-retro-bg inline-block px-2 md:px-3 py-1 -ml-1">
                <span className="text-retro-purple font-bold text-xs md:text-sm tracking-widest italic">
                  {personalInfo.subtitle}
                </span>
              </div>
            </div>
          </div>
        </div>
        
        {/* 头像/插图占位 (不规则图形) (移动端显示在顶部) */}
        <div className="relative group shrink-0 order-1 md:order-2">
          {/* 底层装饰框 */}
          <div className="absolute inset-0 bg-retro-blue translate-x-4 translate-y-4 cyber-clip-alt transition-transform duration-500 group-hover:translate-x-6 group-hover:translate-y-6"></div>
          {/* 边框层 */}
          <div className="absolute inset-0 border-4 border-retro-purple -translate-x-2 -translate-y-2 cyber-clip z-20 pointer-events-none"></div>
          
          <div className="w-56 h-56 md:w-72 md:h-72 bg-retro-bg overflow-hidden relative z-10 cyber-clip">
            <div className="absolute inset-0 bg-gradient-to-br from-retro-purple/20 to-retro-pink/20 z-10 group-hover:opacity-0 transition-opacity duration-500 pointer-events-none" />
            <Image 
              src={personalInfo.avatarUrl}
              alt={`${personalInfo.name}'s Avatar`}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-2"
              priority
            />
          </div>
          
          {/* 赛博准星装饰 */}
          <div className="absolute -bottom-6 -right-6 text-retro-pink font-mono font-bold text-sm tracking-widest">+ LCK_ON</div>
          <div className="absolute -top-2 -right-8 w-16 h-1 bg-retro-text rotate-45"></div>
        </div>
      </section>

      {/* 实时状态看板 (打破方正网格) */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
        
        {/* QQ音乐状态 (大卡片) */}
        <div className="md:col-span-2 relative group -skew-x-2 transition-transform hover:-skew-x-0">
          <div className="absolute inset-0 bg-hatch translate-x-3 translate-y-3 -z-10 cyber-clip"></div>
          <div className="cyber-clip bg-retro-bg border-2 border-retro-text h-full">
            <NowPlayingCard info={personalInfo.nowPlaying} />
          </div>
        </div>

        {/* 天气/位置卡片 (小卡片 - 切角) */}
        <div className="bg-retro-bg border-l-8 border-retro-blue p-6 flex flex-col justify-between relative overflow-hidden group shadow-[4px_4px_0px_0px_var(--retro-blue)] cyber-clip-alt hover:translate-y-[-4px] transition-transform duration-300">
           <div className="absolute -left-12 -bottom-12 w-32 h-32 bg-retro-blue/10 rounded-full blur-2xl group-hover:bg-retro-blue/20 transition-colors" />
          <div className="flex items-center justify-between relative z-10">
            <h2 className="text-xl font-bold uppercase text-retro-blue tracking-widest">Location</h2>
            <WeatherIcon className="text-3xl text-retro-text animate-bounce" />
          </div>
          <div className="mt-4 relative z-10">
            <h3 className="text-4xl font-black tracking-tighter">{temp}</h3>
            <p className="text-retro-text/80 font-bold mt-2 uppercase">{personalInfo.location.city}</p>
            <p className="text-sm text-retro-blue mt-1 font-mono bg-retro-blue/10 inline-block px-2 py-1 border-l-2 border-retro-blue">{weatherInfo.desc}</p>
          </div>
          {/* 垂直装饰文本 */}
          <div className="absolute right-2 top-1/2 -translate-y-1/2 rotate-90 origin-center text-[10px] font-mono text-retro-text/30 tracking-[0.3em] whitespace-nowrap">
            GEO_DATA_LINK_ACTIVE
          </div>
        </div>

        {/* 社交链接 (小卡片 - 带有强烈线条感) */}
        <div className="md:col-span-3 bg-retro-bg border-y-4 border-retro-pink p-6 flex flex-wrap items-center justify-center gap-12 md:gap-24 relative overflow-hidden hover:bg-hatch-pink transition-all duration-500">
           <a href={personalInfo.socials.steam} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-retro-text hover:text-retro-blue hover:scale-110 transition-transform group relative z-10">
             <SiSteam className="text-5xl" />
             <span className="font-black uppercase tracking-[0.2em] text-lg">Steam</span>
           </a>
           <a href={personalInfo.socials.bilibili} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-retro-text hover:text-retro-pink hover:scale-110 transition-transform group relative z-10">
             <SiBilibili className="text-5xl" />
             <span className="font-black uppercase tracking-[0.2em] text-lg">Bilibili</span>
           </a>
           
           {/* 背景装饰斜线 */}
           <div className="absolute right-10 top-0 bottom-0 w-32 -skew-x-[30deg] bg-retro-pink/10 -z-10"></div>
        </div>

      </section>
    </div>
  );
}