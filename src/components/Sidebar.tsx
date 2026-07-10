import { MOCK_POPULAR_POSTS } from "../data";
import QuizWidget from "./QuizWidget";
import WeatherWidget from "./WeatherWidget";
import { BookOpen, TrendingUp, Eye } from "lucide-react";
import logoImg from "../assets/images/discover_pabna_logo_1783349212768.jpg";
import { SiteSettings, Article } from "../types";
import { toBanglaDigits } from "./Header";

interface SidebarProps {
  onSelectArticle: (id: string) => void;
  activeArticleId?: string;
  siteSettings?: SiteSettings;
  articles?: Article[];
}

export default function Sidebar({ onSelectArticle, activeArticleId, siteSettings, articles }: SidebarProps) {
  const facebookPageUrl = siteSettings?.facebookPageUrl || "https://www.facebook.com/DiscoverPabna";
  const facebookGroupUrl = siteSettings?.facebookGroupUrl || "https://www.facebook.com/groups/discoverpabna";

  const trendingArticles = [...(articles || [])]
    .sort((a, b) => (b.views || 0) - (a.views || 0))
    .slice(0, 5);

  return (
    <aside className="w-full flex flex-col gap-8">
      
      {/* ☀️ Weather Widget */}
      <WeatherWidget />

      {/* 🔥 Trending Stories */}
      <div className="w-full bg-white border-3 border-[#1A1A1A] p-6 shadow-[5px_5px_0px_0px_rgba(26,26,26,1)]">
        <h3 className="font-heading text-lg font-black text-[#1A1A1A] border-b-2 border-dashed border-gray-200 pb-3 mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-[#D9383A]" /> ট্রেন্ডিং গল্পসমূহ (জনপ্রিয়)
        </h3>
        
        <div className="flex flex-col gap-4">
          {trendingArticles.length > 0 ? (
            trendingArticles.map((post, idx) => {
              const isActive = activeArticleId === post.id;
              const formattedRank = toBanglaDigits(idx + 1).padStart(2, "০");
              return (
                <button
                  key={post.id}
                  onClick={() => onSelectArticle(post.id)}
                  className={`w-full text-left flex items-start gap-3 group transition-all py-2.5 px-2 border-2 ${
                    isActive 
                      ? "bg-amber-50/70 border-[#B38F4D] shadow-[2px_2px_0px_0px_rgba(26,26,26,1)]" 
                      : "border-transparent hover:border-[#1A1A1A] hover:bg-gray-50/50 hover:shadow-[2px_2px_0px_0px_rgba(26,26,26,1)]"
                  } cursor-pointer`}
                >
                  <span className="flex-shrink-0 w-7 h-7 bg-[#1A1A1A] text-[#E6C280] font-black text-xs flex items-center justify-center border border-[#1A1A1A] shadow-[1px_1px_0px_0px_rgba(179,143,77,0.3)]">
                    {formattedRank}
                  </span>
                  <div className="flex-grow min-w-0">
                    <p className={`font-heading text-xs sm:text-sm font-black text-[#1A1A1A] leading-snug group-hover:text-[#B38F4D] transition-colors line-clamp-2 ${
                      isActive ? "text-[#B38F4D]" : ""
                    }`}>
                      {post.title}
                    </p>
                    <div className="flex items-center gap-2 mt-1 text-[10px] font-mono text-gray-400 font-bold uppercase">
                      <span className="flex items-center gap-0.5 text-amber-700">
                        <Eye className="w-3 h-3 text-[#B38F4D]" /> {toBanglaDigits(post.views || 0)} বার পঠিত
                      </span>
                      {post.category && (
                        <>
                          <span>•</span>
                          <span className="text-[#1A1A1A] bg-gray-100 px-1.5 py-0.2">{post.category}</span>
                        </>
                      )}
                    </div>
                  </div>
                </button>
              );
            })
          ) : (
            <p className="text-xs text-gray-400 font-sans text-center py-4">কোনো ট্রেন্ডিং কন্টেন্ট পাওয়া যায়নি।</p>
          )}
        </div>
      </div>

      {/* 📈 Popular Stories */}
      <div className="w-full bg-white border-3 border-[#1A1A1A] p-6 shadow-[5px_5px_0px_0px_rgba(26,26,26,1)]">
        <h3 className="font-heading text-lg font-black text-[#1A1A1A] border-b-2 border-dashed border-gray-200 pb-3 mb-4 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[#B38F4D]" /> সর্বাধিক পঠিত গল্পসমূহ
        </h3>
        
        <div className="flex flex-col gap-3.5">
          {MOCK_POPULAR_POSTS.map((post, idx) => {
            const isActive = activeArticleId === post.id;
            return (
              <button
                key={post.id}
                onClick={() => onSelectArticle(post.id)}
                className={`w-full text-left flex items-start gap-3 group transition-colors py-2 px-1.5 border ${
                  isActive ? "bg-amber-50/50 border-[#B38F4D]/40" : "border-transparent hover:bg-gray-50"
                }`}
              >
                <span className="font-mono text-sm font-black text-gray-300 group-hover:text-[#B38F4D] transition-colors mt-0.5 select-none">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <p className={`font-heading text-xs sm:text-sm font-bold text-gray-800 leading-snug group-hover:text-[#B38F4D] transition-colors ${
                  isActive ? "text-[#B38F4D]" : ""
                }`}>
                  {post.title}
                </p>
              </button>
            );
          })}
        </div>
      </div>



      {/* 🏆 Quiz Widget */}
      <QuizWidget />
    </aside>
  );
}
