import { useState, useEffect, useRef } from "react";
import { Play, Pause, Square, Volume2 } from "lucide-react";
import { toBanglaDigits } from "./Header";

interface AudioReaderProps {
  title: string;
  author: string;
  content: string;
}

// Helper to strip markdown formatting so SpeechSynthesis reads it naturally
const cleanMarkdownForSpeech = (text: string): string => {
  let cleaned = text;

  // 1. Remove markdown images: ![caption](url) -> only read "চিত্র: caption" or remove completely
  cleaned = cleaned.replace(/!\[(.*?)\]\(.*?\)/g, "");

  // 2. Format subheadings: ### Subtitle -> Subtitle
  cleaned = cleaned.replace(/###\s*(.*)/g, "$1");

  // 3. Keep only the text of links: [Anchor Text](url) -> Anchor Text
  cleaned = cleaned.replace(/\[(.*?)\]\(.*?\)/g, "$1");

  // 4. Remove bold and italics decorators: **bold** or *italic*
  cleaned = cleaned.replace(/\*\*(.*?)\*\*/g, "$1");
  cleaned = cleaned.replace(/\*(.*?)\*/g, "$1");

  // 5. Clean up numbered lists or bulletin hyphens at start of lines
  cleaned = cleaned.replace(/^\s*-\s*/gm, "");
  cleaned = cleaned.replace(/^\s*\d+\.\s*/gm, "");

  // 6. Clean up multiple newlines or empty spaces
  cleaned = cleaned.replace(/\n+/g, " ");

  return cleaned.trim();
};

export default function AudioReader({ title, author, content }: AudioReaderProps) {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [playbackRate, setPlaybackRate] = useState<number>(1.0);
  const [supported, setSupported] = useState<boolean>(true);
  const [statusMessage, setStatusMessage] = useState<string>("পদ্ধতি সচল রয়েছে");

  const synthRef = useRef<SpeechSynthesis | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      synthRef.current = window.speechSynthesis;
    } else {
      setSupported(false);
      setStatusMessage("আপনার ব্রাউজারে অডিও সাপোর্ট নেই");
    }

    // Clean up when leaving page
    return () => {
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    };
  }, []);

  const selectBanglaVoice = (utterance: SpeechSynthesisUtterance) => {
    if (!synthRef.current) return;
    const voices = synthRef.current.getVoices();
    
    // Attempt to find a Bengali voice (e.g. bn-BD or bn-IN)
    const banglaVoice = voices.find(
      (v) => v.lang.toLowerCase().includes("bn") || v.name.toLowerCase().includes("bengali")
    );

    if (banglaVoice) {
      utterance.voice = banglaVoice;
    }
  };

  const handlePlay = () => {
    if (!supported || !synthRef.current) return;

    if (isPaused) {
      // Resume
      synthRef.current.resume();
      setIsPaused(false);
      setIsPlaying(true);
      setStatusMessage("খবরটি পড়া হচ্ছে...");
      return;
    }

    // Cancel any active speech first
    synthRef.current.cancel();

    // Prepare full script to read aloud
    const cleanedContent = cleanMarkdownForSpeech(content);
    const speechScript = `খবরের শিরোনাম: ${title}। কলাম লেখক: ${author}। বিস্তারিত খবর: ${cleanedContent}`;

    const utterance = new SpeechSynthesisUtterance(speechScript);
    utterance.lang = "bn-BD";
    utterance.rate = playbackRate;
    
    // Select beautiful Bengali voice if available
    selectBanglaVoice(utterance);

    utterance.onstart = () => {
      setIsPlaying(true);
      setIsPaused(false);
      setStatusMessage("খবরটি পড়া হচ্ছে...");
    };

    utterance.onend = () => {
      setIsPlaying(false);
      setIsPaused(false);
      setStatusMessage("পড়া সম্পন্ন হয়েছে");
    };

    utterance.onerror = (event) => {
      console.error("SpeechSynthesisUtterance Error:", event);
      setIsPlaying(false);
      setIsPaused(false);
      if (event.error === "interrupted") {
        setStatusMessage("পড়া স্থগিত করা হয়েছে");
      } else {
        setStatusMessage("পড়ার সময় ত্রুটি হয়েছে");
      }
    };

    utteranceRef.current = utterance;
    synthRef.current.speak(utterance);
  };

  const handlePause = () => {
    if (!supported || !synthRef.current) return;
    if (isPlaying && !isPaused) {
      synthRef.current.pause();
      setIsPaused(true);
      setIsPlaying(false);
      setStatusMessage("পড়া সাময়িকভাবে স্থগিত");
    }
  };

  const handleStop = () => {
    if (!supported || !synthRef.current) return;
    synthRef.current.cancel();
    setIsPlaying(false);
    setIsPaused(false);
    setStatusMessage("পড়া বন্ধ করা হয়েছে");
  };

  const changeRate = (rate: number) => {
    setPlaybackRate(rate);
    if (synthRef.current && (isPlaying || isPaused)) {
      // Re-trigger with new rate seamlessly
      handleStop();
      setTimeout(() => {
        // Simple trick to restart immediately with new speed
        const cleanedContent = cleanMarkdownForSpeech(content);
        const speechScript = `খবরের শিরোনাম: ${title}। কলাম লেখক: ${author}। বিস্তারিত খবর: ${cleanedContent}`;

        const utterance = new SpeechSynthesisUtterance(speechScript);
        utterance.lang = "bn-BD";
        utterance.rate = rate;
        selectBanglaVoice(utterance);

        utterance.onstart = () => {
          setIsPlaying(true);
          setIsPaused(false);
          setStatusMessage("খবরটি পড়া হচ্ছে...");
        };

        utterance.onend = () => {
          setIsPlaying(false);
          setIsPaused(false);
          setStatusMessage("পড়া সম্পন্ন হয়েছে");
        };

        utterance.onerror = () => {
          setIsPlaying(false);
          setIsPaused(false);
        };

        utteranceRef.current = utterance;
        synthRef.current.speak(utterance);
      }, 100);
    }
  };

  if (!supported) {
    return null; // Don't show anything if browser doesn't support Web Speech API
  }

  return (
    <div className="w-full bg-[#FAF8F5] border-2 border-[#1A1A1A] p-4.5 mb-6 shadow-[3px_3px_0px_0px_rgba(26,26,26,1)] flex flex-col gap-3.5">
      {/* Title block */}
      <div className="flex items-center justify-between border-b border-dashed border-[#1A1A1A]/10 pb-2">
        <div className="flex items-center gap-2">
          <div className={`p-1.5 bg-[#D9383A] text-white border border-[#1A1A1A] ${isPlaying ? "animate-pulse" : ""}`}>
            <Volume2 className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-heading text-xs sm:text-sm font-black text-[#1A1A1A] tracking-tight">
              নিবন্ধের অডিও সংস্করণ (স্মার্ট রিডার)
            </h4>
            <p className="text-[10px] text-gray-500 font-bold font-sans">
              পড়তে সমস্যা? সুন্দর বাংলায় শুনুন স্বয়ংক্রিয়ভাবে
            </p>
          </div>
        </div>
        <span className="text-[9px] font-bold font-mono px-2 py-0.5 border border-[#1A1A1A] bg-white text-gray-600">
          {statusMessage}
        </span>
      </div>

      {/* Controls panel */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Playback Buttons Group */}
        <div className="flex items-center gap-2">
          {!isPlaying ? (
            <button
              onClick={handlePlay}
              className="flex items-center gap-1.5 bg-[#1A1A1A] text-white hover:bg-[#D9383A] transition-colors border-2 border-[#1A1A1A] px-4 py-2 text-xs font-black uppercase cursor-pointer shadow-[2px_2px_0px_0px_rgba(26,26,26,1)]"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>শুনুন</span>
            </button>
          ) : (
            <button
              onClick={handlePause}
              className="flex items-center gap-1.5 bg-amber-500 text-white hover:bg-[#D9383A] transition-colors border-2 border-[#1A1A1A] px-4 py-2 text-xs font-black uppercase cursor-pointer shadow-[2px_2px_0px_0px_rgba(26,26,26,1)]"
            >
              <Pause className="w-3.5 h-3.5 fill-current" />
              <span>থামুন</span>
            </button>
          )}

          <button
            onClick={handleStop}
            disabled={!isPlaying && !isPaused}
            className="p-2 border-2 border-[#1A1A1A] bg-white text-[#1A1A1A] hover:bg-gray-100 disabled:opacity-40 disabled:hover:bg-white transition-colors cursor-pointer shadow-[2px_2px_0px_0px_rgba(26,26,26,1)]"
            title="সম্পূর্ণ বন্ধ করুন"
          >
            <Square className="w-3.5 h-3.5 fill-current" />
          </button>
        </div>

        {/* Speed Adjustment Controls */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-gray-500 font-black uppercase font-heading">গতি নিয়ন্ত্রণ:</span>
          <div className="flex border border-[#1A1A1A] bg-white text-xs">
            {[0.8, 1.0, 1.2, 1.5].map((rate) => (
              <button
                key={rate}
                onClick={() => changeRate(rate)}
                className={`px-2 py-1 border-r border-[#1A1A1A] last:border-0 font-bold transition-colors cursor-pointer font-mono ${
                  playbackRate === rate
                    ? "bg-[#B38F4D] text-white"
                    : "hover:bg-gray-100 text-[#1A1A1A]"
                }`}
              >
                {toBanglaDigits(rate.toFixed(1))}x
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Visual audio wave representation when playing */}
      {isPlaying && (
        <div className="flex items-end justify-center gap-1 h-5 pt-1 animate-pulse">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => {
            const h = Math.floor(Math.random() * 16) + 4;
            return (
              <div
                key={i}
                style={{ height: `${h}px` }}
                className="w-1 bg-[#D9383A] rounded-full transition-all duration-300"
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
