import React, { useState, FormEvent } from "react";
import { Article, Comment } from "../types";
import { toBanglaDigits, getTimeAgoBangla } from "./Header";
import { User, Calendar, Clock, Share2, MessageSquare, Send, CheckCircle, X, Eye, Facebook, Languages } from "lucide-react";
import { motion } from "motion/react";
import AudioReader from "./AudioReader";
import { getTranslatedArticle, UI_TRANSLATIONS } from "../translationDictionary";

interface ArticleCardProps {
  key?: string;
  article: Article;
  onReadMore: (id: string) => void;
  isSingleView?: boolean;
  comments: Comment[];
  onAddComment: (articleId: string, author: string, text: string) => void;
  onBackToFeed?: () => void;
  onShareArticle?: (id: string) => void;
}

// Helper to parse inline markdown (bold, italic, links)
const parseInlineMarkdown = (text: string): React.ReactNode[] => {
  const regex = /(\*\*.*?\*\*|\*.*?\*|\[.*?\]\(.*?\))/g;
  const parts = text.split(regex);
  
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index} className="font-extrabold text-[#1A1A1A]">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={index} className="italic text-[#1A1A1A]">{part.slice(1, -1)}</em>;
    }
    const linkMatch = part.match(/^\[(.*?)\]\((.*?)\)$/);
    if (linkMatch) {
      return (
        <a
          key={index}
          href={linkMatch[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#D9383A] hover:text-[#B38F4D] hover:underline font-black inline-flex items-center gap-0.5"
        >
          {linkMatch[1]}
        </a>
      );
    }
    return part;
  });
};

export default function ArticleCard({
  article,
  onReadMore,
  isSingleView = false,
  comments,
  onAddComment,
  onBackToFeed,
  onShareArticle,
}: ArticleCardProps) {
  const [commentName, setCommentName] = useState("");
  const [commentText, setCommentText] = useState("");
  const [isCopied, setIsCopied] = useState(false);
  const [activeLightboxImage, setActiveLightboxImage] = useState<string | null>(null);
  const [language, setLanguage] = useState<"bn" | "en">("bn");

  const displayArticle = getTranslatedArticle(article, language);

  const t = (text: string): string => {
    if (language === "en") {
      return UI_TRANSLATIONS[text] || text;
    }
    return text;
  };

  const formatNumber = (num: number): string => {
    if (language === "en") {
      return num.toString();
    }
    return toBanglaDigits(num);
  };

  const articleComments = comments.filter((c) => c.articleId === article.id);

  const handleShare = () => {
    navigator.clipboard.writeText(`${window.location.origin}/?article=${encodeURIComponent(article.id)}`);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 3000);
    if (onShareArticle) {
      onShareArticle(article.id);
    }
  };

  const handleFacebookShare = () => {
    const shareUrl = encodeURIComponent(`${window.location.origin}/?article=${encodeURIComponent(article.id)}`);
    const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`;
    window.open(facebookUrl, "_blank", "width=600,height=400");
    if (onShareArticle) {
      onShareArticle(article.id);
    }
  };

  const handleCommentSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!commentName.trim() || !commentText.trim()) return;
    onAddComment(article.id, commentName.trim(), commentText.trim());
    setCommentName("");
    setCommentText("");
  };

  if (isSingleView) {
    return (
      <article className="w-full bg-white border-3 border-[#1A1A1A] shadow-[5px_5px_0px_0px_rgba(26,26,26,1)] overflow-hidden">
        {/* Banner Image */}
        <div className="w-full h-64 sm:h-96 relative border-b-3 border-[#1A1A1A]">
          <img
            src={displayArticle.image}
            alt={displayArticle.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 left-4 bg-[#D9383A] text-white px-3 py-1 text-xs font-black uppercase tracking-wider border-2 border-[#1A1A1A] shadow-[2px_2px_0px_0px_rgba(26,26,26,1)]">
            {displayArticle.category}
          </div>
          <div className="absolute top-4 right-4 z-10">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLanguage(language === "bn" ? "en" : "bn");
              }}
              className="flex items-center gap-1 bg-[#FAF8F5] text-black px-2.5 py-1 text-xs font-black uppercase border-2 border-[#1A1A1A] shadow-[2px_2px_0px_0px_rgba(26,26,26,1)] hover:bg-[#1A1A1A] hover:text-white transition-all duration-150 cursor-pointer"
            >
              <Languages className="w-3.5 h-3.5" />
              {language === "bn" ? "English" : "বাংলা"}
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8">
          {/* Metadata */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-gray-500 mb-4 border-b border-dashed border-gray-100 pb-4">
            <span className="flex items-center gap-1">
              <User className="w-3.5 h-3.5 text-[#B38F4D]" /> {displayArticle.author}
            </span>
            <span className="flex items-center gap-1 text-amber-700 font-bold">
              <Eye className="w-3.5 h-3.5 text-[#B38F4D]" /> {language === "en" ? `${formatNumber(article.views || 0)} views` : `${formatNumber(article.views || 0)} বার পঠিত`}
            </span>
            <span className="h-3 w-px bg-gray-200"></span>
            <span className="flex items-center gap-1 text-[#B38F4D] font-bold">
              <Share2 className="w-3.5 h-3.5 text-[#B38F4D]" /> {language === "en" ? `${formatNumber(article.shares || 0)} shares` : `${formatNumber(article.shares || 0)} বার শেয়ার`}
            </span>
            <span className="h-3 w-px bg-gray-200"></span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-[#B38F4D]" /> {getTimeAgoBangla(displayArticle.createdAt, displayArticle.date) || displayArticle.date}
            </span>
            <span className="h-3 w-px bg-gray-200"></span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#B38F4D]" /> {t("পঠিত সময়:")} {displayArticle.readTime}
            </span>
          </div>

          {/* 🎙️ Text-to-Speech Article Audio Reader */}
          <AudioReader
            title={displayArticle.title}
            author={displayArticle.author}
            content={displayArticle.content}
          />

          <h2 className="font-heading text-2xl sm:text-3xl font-black text-[#1A1A1A] leading-tight mb-3">
            {displayArticle.title}
          </h2>
          {displayArticle.titleEn && language === "bn" && (
            <p className="font-sans text-xs sm:text-sm text-gray-400 font-bold tracking-wide uppercase mb-6 italic">
              {displayArticle.titleEn}
            </p>
          )}

          {/* Formatted Text Content */}
          <div className="prose max-w-none text-[#222222] font-sans text-[14.5px] sm:text-[15.5px] leading-relaxed mb-8 space-y-4">
            {displayArticle.content.split("\n\n").map((para, i) => {
              if (para.startsWith("###")) {
                return (
                  <h4 key={i} className="font-heading text-lg font-black text-[#1A1A1A] pt-4 pb-1">
                    {parseInlineMarkdown(para.replace("###", "").trim())}
                  </h4>
                );
              }
              if (para.startsWith("-")) {
                return (
                  <ul key={i} className="list-disc pl-5 space-y-1.5 font-medium my-2">
                    {para
                      .split("\n")
                      .map((li, liIdx) => (
                        <li key={liIdx}>{parseInlineMarkdown(li.replace("-", "").trim())}</li>
                      ))}
                  </ul>
                );
              }
              // Numbered list
              if (para.match(/^\d+\./)) {
                return (
                  <ol key={i} className="list-decimal pl-5 space-y-1.5 font-medium my-2">
                    {para
                      .split("\n")
                      .map((li, liIdx) => (
                        <li key={liIdx}>{parseInlineMarkdown(li.replace(/^\d+\./, "").trim())}</li>
                      ))}
                  </ol>
                );
              }
              // Inline markdown image block: ![caption](url)
              const imgMatch = para.trim().match(/^!\[(.*?)\]\((.*?)\)$/);
              if (imgMatch) {
                const caption = imgMatch[1];
                const src = imgMatch[2];
                return (
                  <div key={i} className="my-6 border-3 border-[#1A1A1A] shadow-[3px_3px_0px_0px_rgba(26,26,26,1)] overflow-hidden bg-[#FAF8F5]">
                    <img
                      src={src}
                      alt={caption || "নিবন্ধের চিত্র"}
                      className="w-full max-h-[500px] object-cover block"
                      referrerPolicy="no-referrer"
                    />
                    {caption && (
                      <div className="p-3 bg-white border-t-3 border-[#1A1A1A] text-center text-xs font-bold text-gray-600 font-sans">
                        {caption}
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <p key={i} className="font-medium text-gray-700 leading-relaxed">
                  {parseInlineMarkdown(para)}
                </p>
              );
            })}
          </div>

          {/* Extra Photo Gallery Section */}
          {displayArticle.extraImages && displayArticle.extraImages.length > 0 && (
            <div className="my-8 pt-6 border-t-2 border-dashed border-gray-200">
              <h3 className="font-heading text-md font-black text-[#1A1A1A] mb-4 flex items-center gap-2">
                <span className="w-1.5 h-4 bg-[#D9383A] inline-block"></span>
                {t("গল্পের ছবি গ্যালারি / অ্যালবাম")} ({language === "en" ? `${displayArticle.extraImages.length} photos` : `${toBanglaDigits(displayArticle.extraImages.length)}টি ছবি`})
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {displayArticle.extraImages.map((img, idx) => (
                  <div
                    key={idx}
                    onClick={() => setActiveLightboxImage(img)}
                    className="group relative aspect-video border-2 border-[#1A1A1A] overflow-hidden bg-gray-50 cursor-zoom-in hover:shadow-[3px_3px_0px_0px_rgba(26,26,26,1)] transition-all duration-200"
                  >
                    <img
                      src={img}
                      alt={language === "en" ? `Gallery image ${idx + 1}` : `গ্যালারি ছবি ${idx + 1}`}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                      <span className="bg-white/95 text-black border border-black px-2 py-1 text-[10px] font-black uppercase">
                        {t("বড় করে দেখুন")}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Lightbox Modal overlay */}
          {activeLightboxImage && (
            <div
              className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[9999] flex flex-col items-center justify-center p-4 cursor-zoom-out"
              onClick={() => setActiveLightboxImage(null)}
            >
              <button
                onClick={() => setActiveLightboxImage(null)}
                className="absolute top-6 right-6 text-white hover:text-[#D9383A] bg-black/50 p-2.5 border-2 border-white transition-colors cursor-pointer"
                title={language === "en" ? "Close" : "বন্ধ করুন"}
              >
                <X className="w-6 h-6" />
              </button>
              <div className="max-w-4xl max-h-[80vh] bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(26,26,26,1)] p-2 relative" onClick={(e) => e.stopPropagation()}>
                <img
                  src={activeLightboxImage}
                  alt={language === "en" ? "Gallery image full preview" : "গ্যালারি চিত্র বড় প্রিভিউ"}
                  className="max-w-full max-h-[75vh] object-contain block"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          )}

          {/* Tags list */}
          <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-100 mb-8">
            {displayArticle.tags.map((tag, idx) => (
              <span
                key={idx}
                className="text-[10px] font-bold text-gray-500 bg-gray-100 border border-gray-200 px-2.5 py-1 tracking-wide"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Social Share & Back actions */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-[#FAF8F5] border-2 border-[#1A1A1A] p-4 mb-10 shadow-[3px_3px_0px_0px_rgba(26,26,26,1)]">
            <button
              onClick={onBackToFeed}
              className="text-xs font-black uppercase text-[#1A1A1A] hover:text-[#B38F4D] transition-colors flex items-center gap-1.5 font-sans cursor-pointer"
            >
              {language === "en" ? "← Back to Feed" : "← ফিরে যান (ফিড)"}
            </button>
            <div className="w-full sm:w-auto flex flex-col sm:flex-row gap-2.5">
              <button
                onClick={handleFacebookShare}
                className="flex items-center justify-center gap-2 bg-[#1877F2] hover:bg-[#155fc2] text-white py-2 px-4.5 text-xs font-bold transition-all border-2 border-[#1A1A1A] shadow-[2px_2px_0px_0px_rgba(26,26,26,1)] cursor-pointer"
              >
                <Facebook className="w-3.5 h-3.5 fill-white" />
                {t("ফেসবুকে শেয়ার করুন")}
              </button>
              <button
                onClick={handleShare}
                className="flex items-center justify-center gap-2 bg-[#1A1A1A] hover:bg-[#B38F4D] text-white py-2 px-4.5 text-xs font-bold transition-all border-2 border-[#1A1A1A] shadow-[2px_2px_0px_0px_rgba(26,26,26,1)] cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                {isCopied ? (language === "en" ? "Link Copied! ✓" : "লিঙ্ক কপি হয়েছে! ✓") : t("গল্পের লিঙ্ক কপি করুন")}
              </button>
            </div>
          </div>

          {/* Comments Section */}
          <div className="border-t-2 border-dashed border-gray-200 pt-8">
            <h3 className="font-heading text-lg font-black text-[#1A1A1A] flex items-center gap-2 mb-6">
              <MessageSquare className="w-5 h-5 text-[#B38F4D]" /> {t("মন্তব্যসমূহ")} ({formatNumber(articleComments.length)})
            </h3>

            {/* Comment Form */}
            <form onSubmit={handleCommentSubmit} className="bg-white border-2 border-[#1A1A1A] p-4.5 mb-8 shadow-[3px_3px_0px_0px_rgba(26,26,26,1)]">
              <h4 className="text-xs font-black text-gray-500 uppercase tracking-widest mb-3.5">
                {t("একটি মন্তব্য লিখুন")}
              </h4>
              <div className="grid grid-cols-1 gap-3.5">
                <input
                  type="text"
                  placeholder={language === "en" ? "Enter your name..." : "আপনার নাম লিখুন..."}
                  value={commentName}
                  onChange={(e) => setCommentName(e.target.value)}
                  required
                  className="w-full bg-[#FAF8F5] border-2 border-gray-200 p-2.5 text-xs sm:text-sm font-semibold focus:outline-none focus:border-[#1A1A1A] focus:bg-white"
                />
                <textarea
                  placeholder={language === "en" ? "Write your comment here..." : "আপনার মন্তব্যটি এখানে লিখুন..."}
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  required
                  rows={4}
                  className="w-full bg-[#FAF8F5] border-2 border-gray-200 p-2.5 text-xs sm:text-sm font-semibold focus:outline-none focus:border-[#1A1A1A] focus:bg-white"
                />
                <button
                  type="submit"
                  className="bg-[#1A1A1A] hover:bg-[#B38F4D] text-white text-xs font-black uppercase py-3 px-4 flex items-center justify-center gap-2 transition-all shadow-[2px_2px_0px_0px_rgba(26,26,26,1)] hover:shadow-[3px_3px_0px_0px_rgba(26,26,26,1)] cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" /> {t("মন্তব্য জমা দিন")}
                </button>
              </div>
            </form>

            {/* Comments List */}
            <div className="space-y-4">
              {articleComments.length > 0 ? (
                articleComments.map((comment) => (
                  <div
                    key={comment.id}
                    className="p-4 border-2 border-gray-200 bg-[#FAF8F5]/50 flex gap-3 items-start"
                  >
                    <div className="w-9 h-9 rounded-full bg-[#B38F4D]/10 text-[#B38F4D] border border-[#B38F4D]/20 flex items-center justify-center font-bold text-xs flex-shrink-0">
                      {comment.author.substring(0, 1)}
                    </div>
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <span className="font-heading text-xs sm:text-sm font-black text-[#1A1A1A]">
                          {comment.author}
                        </span>
                        <span className="text-[10px] text-gray-400 font-bold font-sans">
                          {comment.date}
                        </span>
                      </div>
                      <p className="font-sans text-xs sm:text-sm font-medium text-gray-600 leading-relaxed">
                        {comment.text}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 border-2 border-dashed border-gray-100 text-gray-400 text-xs font-medium">
                  {t("এখনও কোনো মন্তব্য করা হয়নি। প্রথম মন্তব্যকারী হোন!")}
                </div>
              )}
            </div>
          </div>
        </div>
      </article>
    );
  }

  // Card list layout for grid feeds
  return (
    <motion.div
      whileHover={{ y: -3, shadow: "8px 8px 0px 0px rgba(26,26,26,1)" }}
      className={`w-full bg-white border-3 border-[#1A1A1A] shadow-[5px_5px_0px_0px_rgba(26,26,26,1)] overflow-hidden transition-all flex flex-col ${
        displayArticle.featured ? "md:flex-row" : "flex-col"
      }`}
    >
      {/* Article Image Container */}
      <div className={`relative flex-shrink-0 ${
        displayArticle.featured ? "w-full md:w-80 h-56 sm:h-64 md:h-full border-b-3 md:border-b-0 md:border-r-3 border-[#1A1A1A]" : "w-full h-48 border-b-3 border-[#1A1A1A]"
      }`}>
        <img
          src={displayArticle.image}
          alt={displayArticle.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 left-3 bg-[#1A1A1A] text-white px-2 py-0.5 text-[9px] font-black uppercase tracking-wider">
          {displayArticle.category}
        </div>
        <div className="absolute top-3 right-3 z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLanguage(language === "bn" ? "en" : "bn");
            }}
            className="flex items-center gap-1 bg-[#FAF8F5] hover:bg-[#1A1A1A] hover:text-white text-black px-1.5 py-0.5 text-[9px] font-black uppercase border-2 border-[#1A1A1A] shadow-[1.5px_1.5px_0px_0px_rgba(26,26,26,1)] transition-all duration-150 cursor-pointer"
          >
            <Languages className="w-3 h-3" />
            {language === "bn" ? "EN" : "বাং"}
          </button>
        </div>
      </div>

      {/* Card Contents */}
      <div className="p-5 flex flex-col justify-between flex-1 gap-3">
        <div>
          {/* Metadata */}
          <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono text-gray-400 font-bold mb-2 uppercase">
            {displayArticle.author && (
              <span className="text-[#B38F4D] flex items-center gap-0.5">
                <User className="w-3 h-3 text-[#B38F4D]" /> {displayArticle.author}
              </span>
            )}
            <span className="text-amber-700 flex items-center gap-0.5 font-bold">
              <Eye className="w-3 h-3 text-[#B38F4D]" /> {language === "en" ? `${formatNumber(article.views || 0)} views` : `${formatNumber(article.views || 0)} বার`}
            </span>
            <span>•</span>
            <span className="text-[#B38F4D] flex items-center gap-0.5 font-bold">
              <Share2 className="w-3 h-3 text-[#B38F4D]" /> {language === "en" ? `${formatNumber(article.shares || 0)} shares` : `${formatNumber(article.shares || 0)} শেয়ার`}
            </span>
            <span>•</span>
            <span>{getTimeAgoBangla(displayArticle.createdAt, displayArticle.date) || displayArticle.date}</span>
            <span>•</span>
            <span>{displayArticle.readTime}</span>
          </div>

          <h3 className="font-heading text-lg sm:text-xl font-black text-[#1A1A1A] leading-snug mb-2 group-hover:text-[#B38F4D]">
            <button onClick={() => onReadMore(displayArticle.id)} className="text-left hover:text-[#B38F4D] cursor-pointer">
              {displayArticle.title}
            </button>
          </h3>

          <p className="font-sans text-xs sm:text-sm text-gray-600 font-medium leading-relaxed mb-4 line-clamp-3">
            {displayArticle.excerpt}
          </p>
        </div>

        {/* Action read footer */}
        <div className="flex justify-between items-center border-t border-dashed border-gray-100 pt-3">
          <div className="flex gap-1.5">
            {displayArticle.tags.slice(0, 2).map((tag, idx) => (
              <span key={idx} className="text-[9px] font-bold text-[#B38F4D] uppercase bg-amber-50 px-1.5 py-0.5">
                #{tag}
              </span>
            ))}
          </div>

          <button
            onClick={() => onReadMore(displayArticle.id)}
            className="text-[10px] font-black uppercase tracking-wider text-[#1A1A1A] hover:text-[#B38F4D] border-1.5 border-[#1A1A1A] px-3 py-1 bg-white hover:bg-[#1A1A1A] hover:text-white transition-all font-sans cursor-pointer"
          >
            {t("গল্পটি পড়ুন ➔")}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
