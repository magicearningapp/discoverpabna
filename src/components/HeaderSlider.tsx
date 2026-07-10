import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { toBanglaDigits } from "./Header";

interface HeaderSliderProps {
  images?: string[];
}

const DEFAULT_SLIDER_IMAGES = [
  "https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80",
];

export default function HeaderSlider({ images = [] }: HeaderSliderProps) {
  const slideImages = images && images.length > 0 ? images : DEFAULT_SLIDER_IMAGES;
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (slideImages.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slideImages.length);
    }, 4000); // Change image every 4 seconds

    return () => clearInterval(timer);
  }, [slideImages.length]);

  return (
    <div 
      id="header-right-slider"
      className="relative bg-white border-3 border-[#1A1A1A] w-full sm:w-[260px] md:w-[300px] h-[105px] overflow-hidden shadow-[4px_4px_0px_0px_#1A1A1A] flex-shrink-0"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full"
        >
          <img
            src={slideImages[currentIndex]}
            alt={`Header slide ${currentIndex + 1}`}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </AnimatePresence>

      {/* Decorative Overlays */}
      <div className="absolute top-2 left-2 bg-[#1A1A1A] text-white px-2 py-0.5 text-[9px] font-black uppercase tracking-wider border border-white">
        পাবনা গ্যালারি
      </div>

      <div className="absolute bottom-2 right-2 bg-white/95 text-[#1A1A1A] font-bold px-1.5 py-0.5 text-[9px] font-mono border border-[#1A1A1A] shadow-[1px_1px_0px_0px_#1A1A1A]">
        {toBanglaDigits(currentIndex + 1)} / {toBanglaDigits(slideImages.length)}
      </div>
    </div>
  );
}
