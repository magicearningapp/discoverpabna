import { useState, useEffect } from "react";
import { TICKER_ITEMS } from "../data";
import { Sparkles, Calendar, Clock, AlertCircle, Facebook } from "lucide-react";
import logoImg from "../assets/images/discover_pabna_logo_1783349212768.jpg";
import { TickerItem, SiteSettings } from "../types";
import HeaderSlider from "./HeaderSlider";

export const toBanglaDigits = (n: string | number): string => {
  const digits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return n
    .toString()
    .split("")
    .map((c) => (!isNaN(parseInt(c)) ? digits[parseInt(c)] : c))
    .join("");
};

export const getTimeAgoBangla = (createdAt?: number, defaultDate?: string): string => {
  if (!createdAt) return defaultDate || "";
  
  // A createdAt of 0 means a seed article that wasn't assigned a dynamic timestamp
  if (createdAt === 0) return defaultDate || "";

  const diff = Date.now() - createdAt;
  if (diff < 0) return defaultDate || ""; // Fallback for timezone skew

  if (diff < 60000) {
    return "এইমাত্র";
  }

  const minutes = Math.floor(diff / 60000);
  if (minutes < 60) {
    return `${toBanglaDigits(minutes)} মিনিট আগে`;
  }

  const hours = Math.floor(diff / 3600000);
  if (hours < 24) {
    return `${toBanglaDigits(hours)} ঘণ্টা আগে`;
  }

  const days = Math.floor(diff / 86400000);
  if (days < 30) {
    return `${toBanglaDigits(days)} দিন আগে`;
  }

  return defaultDate || "";
};

export const getBanglaDayAndDate = (date: Date): string => {
  const options: Intl.DateTimeFormatOptions = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  const engDateStr = date.toLocaleDateString("bn-BD", options);
  return engDateStr;
};

interface HeaderProps {
  onHomeClick?: () => void;
  tickerItems?: TickerItem[];
  siteSettings?: SiteSettings;
}

export default function Header({ onHomeClick, tickerItems, siteSettings }: HeaderProps) {
  const [currentTime, setCurrentTime] = useState<string>("");
  const [ampm, setAmpm] = useState<string>("");
  const [currentDate, setCurrentDate] = useState<string>("");

  const activeTickerItems = tickerItems && tickerItems.length > 0 ? tickerItems : TICKER_ITEMS;

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let rawHours = now.getHours();
      const currentAmpm = rawHours >= 12 ? " PM" : " AM";
      rawHours = rawHours % 12;
      rawHours = rawHours ? rawHours : 12;

      const hoursStr = rawHours.toString().padStart(2, "0");
      const minutesStr = now.getMinutes().toString().padStart(2, "0");
      const secondsStr = now.getSeconds().toString().padStart(2, "0");

      setCurrentTime(toBanglaDigits(`${hoursStr}:${minutesStr}:${secondsStr}`));
      setAmpm(currentAmpm);
      setCurrentDate(getBanglaDayAndDate(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const contactEmail = siteSettings?.contactEmail || "rafiulitaly125@gmail.com";
  const facebookPageUrl = siteSettings?.facebookPageUrl || "https://www.facebook.com/DiscoverPabna";

  return (
    <header className="w-full flex flex-col items-center">
      {/* Newspaper Top Bar (Subtle Info) */}
      <div className="w-full py-2 px-4 border-b-2 border-[#1A1A1A] flex flex-col md:flex-row justify-between items-center text-xs font-mono text-gray-600 gap-2 bg-[#F9F7F3]">
        <div className="flex items-center gap-1">
          <Calendar className="w-3.5 h-3.5 text-[#B38F4D]" />
          <span>আজকের তারিখ: <strong className="text-[#1A1A1A]">{currentDate}</strong></span>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="hidden sm:inline">পাবনা জেলা • প্রতিষ্ঠিত: ১৮৩২ খ্রিঃ</span>
          <span className="h-3 w-px bg-gray-300 hidden sm:inline"></span>
          <span>যোগাযোগ: <a href={`mailto:${contactEmail}`} className="underline hover:text-[#B38F4D]">{contactEmail}</a></span>
          <span className="h-3 w-px bg-gray-300"></span>
          <span className="flex items-center gap-1.5 text-gray-700 bg-amber-50/70 px-2 py-0.5 border border-dashed border-[#B38F4D]/30 font-bold font-mono text-[11px]">
            <Clock className="w-3.5 h-3.5 text-[#B38F4D]" />
            <span>{currentTime}</span>
            <span className="text-[9px] font-sans text-gray-500 font-bold ml-0.5">{ampm}</span>
          </span>
        </div>
      </div>

      {/* Main Newspaper-Style Logo */}
      <div className="w-full py-8 px-4 flex flex-col lg:flex-row items-center justify-between gap-6 border-b-4 border-double border-[#1A1A1A] text-center lg:text-left bg-white">
        <div className="flex flex-col md:flex-row items-center gap-4 lg:gap-6">
          {/* Logo image block clickable to go home */}
          <button 
            onClick={onHomeClick}
            className="flex-shrink-0 hover:scale-105 transition-all cursor-pointer"
            title="ডিসকভার পাবনা হোম বাতায়ন"
          >
            <img 
              src={logoImg} 
              alt="Discover Pabna Logo" 
              className="h-24 sm:h-28 lg:h-32 w-auto object-contain" 
              referrerPolicy="no-referrer"
            />
          </button>
          <div className="flex flex-col items-center md:items-start">
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <button 
                onClick={onHomeClick}
                className="font-heading text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#1A1A1A] uppercase leading-none hover:text-[#B38F4D] transition-colors text-left"
              >
                Discover Pabna
              </button>
              <a 
                href={facebookPageUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#1877F2] hover:bg-[#155fc0] text-white px-3 py-1 text-xs font-black uppercase border-2 border-[#1A1A1A] shadow-[2px_2px_0px_0px_#1A1A1A] transition-all cursor-pointer whitespace-nowrap mt-1 sm:mt-0"
              >
                <Facebook className="w-3.5 h-3.5" />
                <span>ফেসবুক পেজ</span>
              </a>
            </div>
            <p className="font-heading mt-2 text-xs sm:text-sm font-bold text-[#B38F4D] tracking-widest uppercase flex items-center justify-center md:justify-start gap-1">
              <Sparkles className="w-3 h-3 text-[#B38F4D] animate-pulse" />
              সত্যের সন্ধানে, পাবনার সাথে • উত্তরবঙ্গের ডিজিটাল তোরণ
            </p>
          </div>
        </div>

        {/* Dynamic Header Image Slider (placed where the clock used to be) */}
        <HeaderSlider images={siteSettings?.headerSliderImages} />
      </div>

      {/* Breaking News Ticker Row */}
      <div className="w-full bg-[#FAF7F2] border-x-3 border-b-3 border-[#1A1A1A] flex items-center overflow-hidden h-11 relative shadow-[4px_4px_0px_0px_rgba(26,26,26,1)] my-4">
        <div className="bg-[#D9383A] text-white font-black text-xs sm:text-sm uppercase px-4 h-full flex items-center gap-1.5 border-r-3 border-[#1A1A1A] z-10 whitespace-nowrap select-none shadow-[2px_0px_5px_rgba(0,0,0,0.15)]">
          <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
          ব্রেকিং নিউজ
        </div>
        <div className="flex-1 overflow-hidden relative h-full flex items-center">
          <div className="absolute top-0 bottom-0 flex items-center whitespace-nowrap animate-ticker hover:[animation-play-state:paused] cursor-pointer text-xs sm:text-sm font-bold text-[#1A1A1A] pl-4">
            {activeTickerItems.map((item, idx) => (
              <span key={item.id} className="inline-flex items-center mx-4">
                {item.isImportant ? (
                  <span className="text-[#D9383A] mr-1.5 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4 inline" />
                    <strong>{item.text}</strong>
                  </span>
                ) : (
                  <span className="text-gray-800">{item.text}</span>
                )}
                <span className="text-gray-400 ml-8 font-normal">|</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
