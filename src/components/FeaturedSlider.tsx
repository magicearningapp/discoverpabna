import { useState, useEffect, useRef } from "react";
import { Article } from "../types";
import { toBanglaDigits } from "./Header";
import { ArrowLeft, ArrowRight, Clock, Calendar, Bookmark } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FeaturedSliderProps {
  articles: Article[];
  onSelectArticle: (id: string) => void;
}

export default function FeaturedSlider({ articles, onSelectArticle }: FeaturedSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // 1 for right, -1 for left
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const featuredList = articles.filter((a) => a.featured);

  useEffect(() => {
    if (featuredList.length <= 1 || isHovered) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      handleNext();
    }, 5000); // Auto slide every 5 seconds

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentIndex, isHovered, featuredList.length]);

  if (featuredList.length === 0) return null;

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % featuredList.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + featuredList.length) % featuredList.length);
  };

  const activeArticle = featuredList[currentIndex];

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? "100%" : "-100%",
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? "100%" : "-100%",
      opacity: 0,
    }),
  };

  return (
    <div 
      id="featured-posts-slider"
      className="w-full bg-white border-3 border-[#1A1A1A] p-4.5 shadow-[5px_5px_0px_0px_rgba(26,26,26,1)] mb-8"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Slider Title Header */}
      <div className="flex items-center justify-between border-b-2 border-dashed border-gray-200 pb-2.5 mb-4">
        <h3 className="font-heading text-sm sm:text-base font-black text-[#1A1A1A] flex items-center gap-1.5 uppercase">
          <Bookmark className="w-4 h-4 text-[#B38F4D] fill-[#B38F4D]" />
          নির্বাচিত বিশেষ খবর ({toBanglaDigits(featuredList.length)})
        </h3>
        
        {/* Navigation Arrows */}
        {featuredList.length > 1 && (
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              className="p-1 sm:p-1.5 border-2 border-[#1A1A1A] bg-white hover:bg-[#1A1A1A] hover:text-white text-[#1A1A1A] transition-colors cursor-pointer shadow-[2px_2px_0px_0px_#1A1A1A] active:translate-y-[2px] active:shadow-none"
              title="পূর্ববর্তী"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleNext}
              className="p-1 sm:p-1.5 border-2 border-[#1A1A1A] bg-white hover:bg-[#1A1A1A] hover:text-white text-[#1A1A1A] transition-colors cursor-pointer shadow-[2px_2px_0px_0px_#1A1A1A] active:translate-y-[2px] active:shadow-none"
              title="পরবর্তী"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Main Sliding Content Window */}
      <div className="relative overflow-hidden w-full min-h-[360px] sm:min-h-[220px] md:min-h-[260px] flex items-center">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={activeArticle.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
            }}
            className="w-full grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch"
          >
            {/* Slide Image Left */}
            <div className="md:col-span-5 relative h-48 sm:h-56 md:h-64 border-2 border-[#1A1A1A] overflow-hidden group">
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 left-3 bg-[#D9383A] text-white px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider border border-[#1A1A1A] shadow-[1px_1px_0px_0px_#1A1A1A]">
                {activeArticle.category}
              </div>
            </div>

            {/* Slide Details Right */}
            <div className="md:col-span-7 flex flex-col justify-between py-1">
              <div>
                {/* Meta details */}
                <div className="flex items-center gap-3.5 text-[10px] font-mono text-gray-400 font-bold mb-2 uppercase">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-[#B38F4D]" />
                    {activeArticle.date}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#B38F4D]" />
                    {activeArticle.readTime}
                  </span>
                </div>

                {/* Heading */}
                <h4 className="font-heading text-lg sm:text-xl lg:text-2xl font-black text-[#1A1A1A] leading-snug mb-3 hover:text-[#B38F4D] transition-colors">
                  <button 
                    onClick={() => onSelectArticle(activeArticle.id)} 
                    className="text-left font-bold"
                  >
                    {activeArticle.title}
                  </button>
                </h4>

                {/* Excerpt */}
                <p className="font-sans text-xs sm:text-sm text-gray-600 font-medium leading-relaxed mb-4 line-clamp-3 md:line-clamp-4">
                  {activeArticle.excerpt}
                </p>
              </div>

              {/* Bottom tag list & CTA */}
              <div className="flex justify-between items-center border-t border-dashed border-gray-100 pt-3 mt-auto">
                <div className="flex gap-2">
                  {activeArticle.tags.slice(0, 3).map((tag, idx) => (
                    <span 
                      key={idx} 
                      className="text-[9px] font-bold text-[#B38F4D] uppercase bg-amber-50 px-2 py-0.5 border border-amber-100"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => onSelectArticle(activeArticle.id)}
                  className="text-[10px] font-black uppercase tracking-wider text-white bg-[#1A1A1A] hover:bg-[#B38F4D] border-2 border-[#1A1A1A] px-4 py-1.5 transition-all shadow-[2px_2px_0px_0px_rgba(26,26,26,1)] active:translate-y-[2px] active:shadow-none cursor-pointer font-sans"
                >
                  গল্পটি পড়ুন ➔
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Dots Indicator */}
      {featuredList.length > 1 && (
        <div className="flex justify-center items-center gap-1.5 mt-4">
          {featuredList.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setDirection(idx > currentIndex ? 1 : -1);
                setCurrentIndex(idx);
              }}
              className={`h-2 transition-all cursor-pointer rounded-none border border-[#1A1A1A] ${
                idx === currentIndex ? "w-6 bg-[#B38F4D]" : "w-2 bg-gray-200 hover:bg-gray-400"
              }`}
              title={`স্লাইড ${toBanglaDigits(idx + 1)}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
