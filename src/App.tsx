import React, { useState, useEffect } from "react";
import { ARTICLES, ARTICLE_CATEGORIES, CATEGORY_GROUPS } from "./data";
import { Comment, Article, TickerItem, ViewerSubmission, SiteSettings } from "./types";
import Header, { toBanglaDigits, getTimeAgoBangla } from "./components/Header";
import Sidebar from "./components/Sidebar";
import ArticleCard from "./components/ArticleCard";
import AdminPanel from "./components/AdminPanel";
import FeaturedSlider from "./components/FeaturedSlider";
import EmergencyServices from "./components/EmergencyServices";
import { 
  seedDatabaseIfEmpty, 
  subscribeArticles, 
  subscribeComments, 
  saveComment,
  subscribeTickerItems,
  subscribeSubmissions,
  saveSubmission,
  subscribeSiteSettings,
  incrementArticleViews,
  incrementArticleShares,
  saveSubscriber
} from "./dbService";
import { 
  Search, 
  Compass, 
  BookOpen, 
  Heart, 
  Settings, 
  PenTool, 
  X, 
  CheckCircle, 
  User, 
  Calendar, 
  FileText,
  Upload,
  Send
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const DEFAULT_SETTINGS: SiteSettings = {
  id: "global",
  facebookPageUrl: "https://www.facebook.com/DiscoverPabna",
  facebookGroupUrl: "https://www.facebook.com/groups/discoverpabna",
  instagramUrl: "https://www.instagram.com/discoverpabna",
  youtubeUrl: "https://youtube.com/@DiscoverPabna",
  contactEmail: "rafiulitaly125@gmail.com"
};

export default function App() {
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [activeParentGroup, setActiveParentGroup] = useState<string>("সব খবর");
  const [activeSubCategory, setActiveSubCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");

  const activeCategory = activeSubCategory || activeParentGroup;
  
  // Real-time database states
  const [articles, setArticles] = useState<Article[]>(ARTICLES);
  const [comments, setComments] = useState<Comment[]>([]);
  const [tickerItems, setTickerItems] = useState<TickerItem[]>([]);
  const [submissions, setSubmissions] = useState<ViewerSubmission[]>([]);
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);

  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Reader Submission states
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [showSubmitSuccess, setShowSubmitSuccess] = useState(false);
  const [submitFormData, setSubmitFormData] = useState({
    title: "",
    author: "",
    category: "ইতিহাস ও ঐতিহ্য",
    content: "",
    image: "",
    mobile: "",
    email: ""
  });
  const [submitImageMode, setSubmitImageMode] = useState<"upload" | "url">("upload");
  const [isSubmitCompressing, setIsSubmitCompressing] = useState(false);
  const [submitDragActive, setSubmitDragActive] = useState(false);

  // Statistics counters
  const [likes, setLikes] = useState(2584);
  const [hasLiked, setHasLiked] = useState(false);

  // Newsletter subscription states
  const [subscriberEmail, setSubscriberEmail] = useState("");
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [subscribeStatus, setSubscribeStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subscriberEmail || !subscriberEmail.trim()) return;
    setIsSubscribing(true);
    setSubscribeStatus("idle");
    try {
      const sanitizedEmail = subscriberEmail.trim().toLowerCase();
      await saveSubscriber({
        id: sanitizedEmail,
        email: sanitizedEmail,
        createdAt: Date.now()
      });
      setSubscriberEmail("");
      setSubscribeStatus("success");
      // Reset success status after 5 seconds
      setTimeout(() => {
        setSubscribeStatus("idle");
      }, 5000);
    } catch (error) {
      console.error("Subscription error: ", error);
      setSubscribeStatus("error");
    } finally {
      setIsSubscribing(false);
    }
  };

  // Seed on startup & subscribe in real-time
  useEffect(() => {
    // Seed standard fallback articles if database is empty
    seedDatabaseIfEmpty();

    // Subscribe to articles
    const unsubscribeArticles = subscribeArticles((updatedArticles) => {
      if (updatedArticles.length > 0) {
        setArticles(updatedArticles);
      }
    });

    // Subscribe to comments
    const unsubscribeComments = subscribeComments((updatedComments) => {
      setComments(updatedComments);
    });

    // Subscribe to ticker items
    const unsubscribeTicker = subscribeTickerItems((updatedTickers) => {
      setTickerItems(updatedTickers);
    });

    // Subscribe to submissions
    const unsubscribeSubmissions = subscribeSubmissions((updatedSubmissions) => {
      setSubmissions(updatedSubmissions);
    });

    // Subscribe to site settings
    const unsubscribeSettings = subscribeSiteSettings((updatedSettings) => {
      if (updatedSettings) {
        setSiteSettings(updatedSettings);
      }
    });

    return () => {
      unsubscribeArticles();
      unsubscribeComments();
      unsubscribeTicker();
      unsubscribeSubmissions();
      unsubscribeSettings();
    };
  }, []);

  // Sync selectedArticleId with URL hash and query params for sharing and browser history support
  useEffect(() => {
    const handleUrlRouting = () => {
      // 1. Check query parameter first (e.g. ?article=id or ?id=id)
      const params = new URLSearchParams(window.location.search);
      const queryId = params.get("article") || params.get("id");
      if (queryId) {
        setSelectedArticleId(queryId);
        return;
      }

      // 2. Fallback to hash routing and strip query parameters attached to hash (e.g. #id?fbclid=...)
      const hash = window.location.hash;
      if (hash && hash.startsWith("#")) {
        let cleanHash = hash.substring(1);
        if (cleanHash.includes("?")) {
          cleanHash = cleanHash.split("?")[0];
        }
        const id = decodeURIComponent(cleanHash);
        if (id) {
          setSelectedArticleId(id);
          return;
        }
      }
      setSelectedArticleId(null);
    };

    handleUrlRouting(); // Run on initial mount

    window.addEventListener("hashchange", handleUrlRouting);
    window.addEventListener("popstate", handleUrlRouting);
    return () => {
      window.removeEventListener("hashchange", handleUrlRouting);
      window.removeEventListener("popstate", handleUrlRouting);
    };
  }, []);

  useEffect(() => {
    if (selectedArticleId) {
      const encodedId = encodeURIComponent(selectedArticleId);
      if (window.location.hash !== `#${encodedId}`) {
        window.location.hash = encodedId;
      }
    } else {
      if (window.location.hash !== "" && window.location.hash !== "#") {
        window.history.pushState(null, "", window.location.pathname + window.location.search);
      }
    }
  }, [selectedArticleId]);

  useEffect(() => {
    if (selectedArticleId) {
      incrementArticleViews(selectedArticleId);
    }
  }, [selectedArticleId]);

  const handleAddComment = async (articleId: string, author: string, text: string) => {
    const newComment: Comment = {
      id: `comment-${Date.now()}`,
      articleId,
      author,
      text,
      date: new Date().toLocaleDateString("bn-BD", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    };
    try {
      await saveComment(newComment);
    } catch (err) {
      console.error("Error saving comment: ", err);
      // Fallback local update
      setComments((prev) => [newComment, ...prev]);
    }
  };

  const handleShareArticle = async (articleId: string) => {
    try {
      await incrementArticleShares(articleId);
    } catch (err) {
      console.error("Error updating share count:", err);
    }
  };

  const handleLikePortal = () => {
    if (hasLiked) {
      setLikes((prev) => prev - 1);
      setHasLiked(false);
    } else {
      setLikes((prev) => prev + 1);
      setHasLiked(true);
    }
  };

  const compressSubmitImage = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          let width = img.width;
          let height = img.height;
          const maxDim = 800;

          if (width > maxDim || height > maxDim) {
            if (width > height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            const compressedBase64 = canvas.toDataURL("image/jpeg", 0.7);
            resolve(compressedBase64);
          } else {
            resolve(event.target?.result as string);
          }
        };
        img.onerror = (err) => reject(err);
        img.src = event.target?.result as string;
      };
      reader.onerror = (err) => reject(err);
      reader.readAsDataURL(file);
    });
  };

  const handleSubmitImageFile = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("দয়া করে শুধুমাত্র ছবি আপলোড করুন!");
      return;
    }
    setIsSubmitCompressing(true);
    try {
      const compressedDataUrl = await compressSubmitImage(file);
      setSubmitFormData((prev) => ({ ...prev, image: compressedDataUrl }));
    } catch (error) {
      console.error("Image compression error: ", error);
      alert("ছবি প্রসেস করতে সমস্যা হয়েছে। অন্য কোনো ছবি দিয়ে চেষ্টা করুন।");
    } finally {
      setIsSubmitCompressing(false);
    }
  };

  const handleSubmitDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setSubmitDragActive(true);
    } else if (e.type === "dragleave") {
      setSubmitDragActive(false);
    }
  };

  const handleSubmitDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setSubmitDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      await handleSubmitImageFile(e.dataTransfer.files[0]);
    }
  };

  const handleSubmitFileInput = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      await handleSubmitImageFile(e.target.files[0]);
    }
  };

  const handleReaderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!submitFormData.title.trim() || !submitFormData.author.trim() || !submitFormData.content.trim()) {
      alert("দয়া করে সবগুলি ঘর সঠিকভাবে পূরণ করুন!");
      return;
    }

    const newSubmission: ViewerSubmission = {
      id: `submission-${Date.now()}`,
      title: submitFormData.title.trim(),
      author: submitFormData.author.trim(),
      category: submitFormData.category,
      content: submitFormData.content.trim(),
      date: new Date().toLocaleDateString("bn-BD", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      approved: false, // Default is pending approval
      createdAt: Date.now(),
      image: submitFormData.image || undefined,
      mobile: submitFormData.mobile.trim() || undefined,
      email: submitFormData.email.trim() || undefined
    };

    try {
      await saveSubmission(newSubmission);
      setIsSubmitModalOpen(false);
      setShowSubmitSuccess(true);
      setSubmitFormData({
        title: "",
        author: "",
        category: "ইতিহাস ও ঐতিহ্য",
        content: "",
        image: "",
        mobile: "",
        email: ""
      });
    } catch (error) {
      console.error("Error submitting reader content: ", error);
      alert("দুঃখিত, লেখাটি সাবমিট করতে সমস্যা হয়েছে। দয়া করে আবার চেষ্টা করুন।");
    }
  };

  // Dynamic or legacy approved submissions mapped to standard Article structure
  const legacyApprovedArticles: Article[] = submissions
    .filter((sub) => sub.approved && !articles.some((art) => art.id === sub.id))
    .map((sub) => ({
      id: sub.id,
      title: sub.title,
      titleEn: `reader-column-${sub.id}`,
      excerpt: sub.content.substring(0, 150) + (sub.content.length > 150 ? "..." : ""),
      content: sub.content,
      category: "পাঠকদের কলাম",
      image: sub.image || "https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?auto=format&fit=crop&w=800&q=80",
      author: sub.author,
      date: sub.date,
      readTime: "৩ মিনিট",
      tags: ["পাঠক_কলাম", "পাবনা", sub.category || "পাঠকদের_কলাম"],
      featured: false,
      views: sub.views || 0
    }));

  const allArticles = [...articles, ...legacyApprovedArticles];

  const selectedArticle = allArticles.find((a) => a.id === selectedArticleId);

  // Filter articles based on Category AND Search Query
  const filteredArticles = allArticles.filter((article) => {
    let matchesCategory = false;
    
    if (activeParentGroup === "সব খবর") {
      matchesCategory = true;
    } else if (activeParentGroup === "পাঠকদের কলাম") {
      matchesCategory = article.category === "পাঠকদের কলাম";
    } else {
      const group = CATEGORY_GROUPS.find((g) => g.name === activeParentGroup);
      if (group) {
        if (activeSubCategory) {
          matchesCategory = article.category === activeSubCategory;
        } else {
          matchesCategory = group.subcategories.includes(article.category);
        }
      } else {
        matchesCategory = article.category === activeParentGroup;
      }
    }
    
    const matchesSearch =
      searchQuery.trim() === "" ||
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (article.titleEn && article.titleEn.toLowerCase().includes(searchQuery.toLowerCase())) ||
      article.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  // Filter out featured articles and readers' columns from main homepage list to avoid duplicating with slider/sub-sections
  const displayArticles = activeCategory === "সব খবর" && searchQuery.trim() === ""
    ? filteredArticles.filter((a) => !a.featured && a.category !== "পাঠকদের কলাম")
    : filteredArticles;

  // Approved Viewer Submissions matching search query (shown on "পাঠকদের কলাম")
  const approvedSubmissions = submissions.filter((sub) => {
    if (!sub.approved) return false;
    
    const matchesSearch =
      searchQuery.trim() === "" ||
      sub.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.content.toLowerCase().includes(searchQuery.toLowerCase());
      
    return matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#1A1A1A] font-sans antialiased p-3 sm:p-5 md:p-8 max-w-[1280px] mx-auto selection:bg-[#B38F4D] selection:text-white">
      
      {/* 📰 Newspaper-Style Header with Live News Ticker */}
      <Header 
        tickerItems={tickerItems}
        siteSettings={siteSettings}
        onHomeClick={() => {
          setSelectedArticleId(null);
          setActiveParentGroup("সব খবর");
          setActiveSubCategory(null);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }} 
      />

      {/* Category Labels & Search Controls Bar */}
      <div className="w-full bg-white border-3 border-[#1A1A1A] p-4.5 flex flex-col gap-4 shadow-[4px_4px_0px_0px_rgba(26,26,26,1)] mb-8 mt-4">
        <div className="w-full flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-4">
          {/* Parent Category Groups */}
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORY_GROUPS.map((group) => {
              const isSelected = activeParentGroup === group.name;
              const isSpecialColumn = group.name === "পাঠকদের কলাম";
              
              return (
                <button
                  key={group.name}
                  onClick={() => {
                    setActiveParentGroup(group.name);
                    setActiveSubCategory(null);
                    setSelectedArticleId(null);
                  }}
                  className={`px-3 py-1.5 text-xs sm:text-sm font-black border-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                    isSelected
                      ? isSpecialColumn
                        ? "bg-[#D9383A] text-white border-[#1A1A1A] shadow-[2px_2px_0px_0px_#B38F4D]"
                        : "bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-[2px_2px_0px_0px_#B38F4D]"
                      : isSpecialColumn
                        ? "bg-[#FFFbeb] border-[#F59e0b]/50 text-[#B45309] hover:border-[#1A1A1A] hover:text-[#1A1A1A]"
                        : "bg-[#FAF8F5] border-gray-200 text-gray-700 hover:border-[#1A1A1A] hover:text-[#1A1A1A]"
                  }`}
                >
                  {isSpecialColumn && <PenTool className="w-4 h-4 text-[#B38F4D]" />}
                  {group.name}
                  {isSpecialColumn && ` (${submissions.filter(s => s.approved).length})`}
                </button>
              );
            })}
          </div>

          {/* Live Search Bar & Admin Button */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 w-full xl:w-auto">
            <div className="relative flex-grow sm:flex-grow-0 sm:w-64">
              <input
                type="text"
                placeholder="ইতিহাস, খাবার বা ট্যাগ খুঁজুন..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#FAF8F5] border-2 border-gray-200 px-3 py-2 pl-9 text-xs sm:text-sm font-bold placeholder-gray-400 focus:outline-none focus:border-[#1A1A1A]"
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
            </div>

            <button
              onClick={() => setIsAdminOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-black border-2 border-[#1A1A1A] bg-white text-[#1A1A1A] hover:bg-[#B38F4D] hover:text-white transition-all cursor-pointer whitespace-nowrap shadow-[2px_2px_0px_0px_rgba(26,26,26,1)]"
              title="অ্যাডমিন নিয়ন্ত্রণ কক্ষ (CPanel)"
            >
              <Settings className="w-4 h-4" />
              <span>অ্যাডমিন বাতায়ন</span>
            </button>
          </div>
        </div>

        {/* Dynamic Sub-categories Bar (Shown if the selected group has subcategories) */}
        {(() => {
          const activeGroupObj = CATEGORY_GROUPS.find(g => g.name === activeParentGroup);
          if (!activeGroupObj || !activeGroupObj.subcategories || activeGroupObj.subcategories.length === 0) {
            return null;
          }
          
          return (
            <div className="w-full bg-[#FAF8F5] border-2 border-[#1A1A1A] p-3 flex flex-wrap items-center gap-2 mt-1 animate-fadeIn">
              <span className="text-[10px] sm:text-xs font-black uppercase text-gray-500 tracking-wider mr-2">উপ-বিভাগ (Sub-categories):</span>
              
              {/* "All" button for this parent group */}
              <button
                onClick={() => {
                  setActiveSubCategory(null);
                  setSelectedArticleId(null);
                }}
                className={`px-2.5 py-1 text-xs font-bold border-2 transition-all cursor-pointer ${
                  activeSubCategory === null
                    ? "bg-[#B38F4D] text-white border-[#1A1A1A] shadow-[1px_1px_0px_0px_rgba(26,26,26,1)]"
                    : "bg-white border-gray-200 text-gray-600 hover:border-[#1A1A1A] hover:text-[#1A1A1A]"
                }`}
              >
                সব ({activeParentGroup})
              </button>

              {activeGroupObj.subcategories.map((subcat) => {
                const isSubSelected = activeSubCategory === subcat;
                return (
                  <button
                    key={subcat}
                    onClick={() => {
                      setActiveSubCategory(subcat);
                      setSelectedArticleId(null);
                    }}
                    className={`px-2.5 py-1 text-xs font-bold border-2 transition-all cursor-pointer ${
                      isSubSelected
                        ? "bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-[1px_1px_0px_0px_rgba(26,26,26,1)]"
                        : "bg-white border-gray-200 text-gray-600 hover:border-[#1A1A1A] hover:text-[#1A1A1A]"
                    }`}
                  >
                    {subcat}
                  </button>
                );
              })}
            </div>
          );
        })()}
      </div>

      {/* Main Bento Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Columns: Feed Content Area */}
        <section className="lg:col-span-2 flex flex-col gap-8">
          <AnimatePresence mode="wait">
            {selectedArticle ? (
              // Detailed Single Article View
              <motion.div
                key="single-article"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
              >
                <ArticleCard
                  article={selectedArticle}
                  isSingleView={true}
                  comments={comments}
                  onAddComment={handleAddComment}
                  onBackToFeed={() => setSelectedArticleId(null)}
                  onReadMore={() => {}}
                  onShareArticle={handleShareArticle}
                />
              </motion.div>
            ) : activeCategory === "পাঠকদের কলাম" ? (
              // ✍️ Dynamic Readers' Submissions Column View
              <motion.div
                key="readers-column-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col gap-6"
              >
                {/* Community Header Block */}
                <div className="w-full bg-white border-3 border-[#1A1A1A] p-6 sm:p-8 shadow-[5px_5px_0px_0px_#B38F4D] text-left">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                      <h2 className="font-heading text-xl sm:text-2xl font-black text-[#1A1A1A] flex items-center gap-2">
                        <PenTool className="w-6 h-6 text-[#B38F4D]" />
                        পাঠকদের স্বাধীন কলাম
                      </h2>
                      <p className="text-xs sm:text-sm text-gray-500 font-medium mt-1">
                        পাবনার ঐতিহ্য, দর্শনীয় স্থান বা প্রিয় স্মৃতিকথা লিখে সবার সাথে শেয়ার করুন!
                      </p>
                    </div>
                    <button
                      onClick={() => setIsSubmitModalOpen(true)}
                      className="bg-[#D9383A] hover:bg-[#1A1A1A] text-white font-black text-xs sm:text-sm py-3 px-5 border-2 border-[#1A1A1A] shadow-[3px_3px_0px_0px_rgba(26,26,26,1)] transition-all cursor-pointer whitespace-nowrap"
                    >
                      ✍️ আপনার লেখা পাঠান (Submit Your Article)
                    </button>
                  </div>
                </div>

                {/* Submissions feed list */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredArticles.length > 0 ? (
                    filteredArticles.map((article) => (
                      <ArticleCard
                        key={article.id}
                        article={article}
                        onReadMore={() => {
                          setSelectedArticleId(article.id);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        onAddComment={handleAddComment}
                        comments={comments}
                        onShareArticle={handleShareArticle}
                      />
                    ))
                  ) : (
                    <div className="md:col-span-2 text-center py-20 bg-white border-2 border-dashed border-gray-200">
                      <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                      <p className="font-heading text-base font-bold text-gray-500">বর্তমানে কোনো অনুমোদিত পাঠকের কলাম নেই।</p>
                      <p className="text-xs text-gray-400 mt-1">
                        {searchQuery ? "অনুগ্রহ করে অন্য কোনো কীওয়ার্ড ব্যবহার করে চেষ্টা করুন।" : "আপনার লেখা আমাদের ইমেইলে বা সাবমিট ফর্মের মাধ্যমে পাঠান!"}
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>
            ) : activeCategory === "জরুরি সেবা" ? (
              // 📞 Pabna Emergency Services Directory View
              <motion.div
                key="emergency-services-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <EmergencyServices />
              </motion.div>
            ) : (
              // 📰 Classic news feed in 3-column newspaper compact grid
              <motion.div
                key="main-feed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col gap-6"
              >
                {/* 🎠 Featured Articles Slider */}
                {activeCategory === "সব খবর" && searchQuery.trim() === "" && (
                  <FeaturedSlider
                    articles={allArticles}
                    onSelectArticle={(id) => {
                      setSelectedArticleId(id);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  />
                )}

                {/* Active Category Header tag */}
                <div className="flex items-center justify-between border-b-3 border-[#1A1A1A] pb-2">
                  <h2 className="font-heading text-lg sm:text-xl font-black uppercase text-[#1A1A1A] flex items-center gap-2">
                    <Compass className="w-5 h-5 text-[#B38F4D]" /> {activeCategory === "সব খবর" ? "রিসেন্ট পোস্ট সমূহ" : activeCategory}
                  </h2>
                  <span className="text-xs font-mono font-bold text-gray-400">
                    {toBanglaDigits(displayArticles.length)}টি খবর পাওয়া গেছে
                  </span>
                </div>

                {displayArticles.length > 0 ? (
                  /* 📰 Compact News Grid exactly matching the user's screenshot */
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-gray-200 bg-white shadow-sm">
                    {displayArticles.map((article) => (
                      <div 
                        key={article.id} 
                        onClick={() => {
                          setSelectedArticleId(article.id);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="group flex items-start justify-between p-4 bg-white hover:bg-[#FAF8F5]/80 transition-all duration-200 cursor-pointer border-r border-b border-gray-200"
                      >
                        {/* Left Side: Title of the article */}
                        <div className="flex-1 pr-3 flex flex-col justify-between h-full min-h-[85px]">
                          <div>
                            <h4 className="font-heading text-sm sm:text-[14px] font-black text-[#1A1A1A] leading-snug group-hover:text-[#D9383A] transition-colors line-clamp-3">
                              {article.title}
                            </h4>
                          </div>
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-2 text-[9px] font-mono text-gray-400 font-bold uppercase">
                            <span className="text-[#B38F4D]">{article.category}</span>
                            <span>•</span>
                            {article.author && (
                              <>
                                <span className="text-amber-700">লেখক: {article.author}</span>
                                <span>•</span>
                              </>
                            )}
                            <span>{getTimeAgoBangla(article.createdAt, article.date) || article.date}</span>
                            <span>•</span>
                            <span>{article.readTime}</span>
                          </div>
                        </div>

                        {/* Right Side: Small thumbnail image exactly as in screenshot */}
                        <div className="w-20 h-14 sm:w-24 sm:h-16 flex-shrink-0 border border-gray-100 overflow-hidden bg-gray-50 rounded-sm">
                          <img
                            src={article.image}
                            alt={article.title}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="w-full text-center py-16 bg-white border-2 border-dashed border-gray-200">
                    <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                    <p className="font-heading text-base font-bold text-gray-500">দুঃখিত, কোনো মিল খুঁজে পাওয়া যায়নি!</p>
                    <p className="text-xs text-gray-400 mt-1">অনুগ্রহ করে অন্য কোনো কীওয়ার্ড ব্যবহার করে চেষ্টা করুন।</p>
                  </div>
                )}

                {/* ✍️ Reader's Column Section (shown only on homepage, between Recent Posts and Travel Planner) */}
                {activeCategory === "সব খবর" && searchQuery.trim() === "" && (
                  <div className="flex flex-col gap-6 mt-4">
                    <div className="flex items-center justify-between border-b-3 border-[#D9383A] pb-2">
                      <h2 className="font-heading text-lg sm:text-xl font-black uppercase text-[#1A1A1A] flex items-center gap-2">
                        <PenTool className="w-5 h-5 text-[#D9383A]" /> পাঠকদের কলাম
                      </h2>
                      <span className="text-xs font-mono font-bold text-gray-400">
                        {toBanglaDigits(allArticles.filter((a) => a.category === "পাঠকদের কলাম").length)}টি কলাম পাওয়া গেছে
                      </span>
                    </div>

                    {allArticles.filter((a) => a.category === "পাঠকদের কলাম").length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-gray-200 bg-white shadow-sm">
                        {allArticles
                          .filter((a) => a.category === "পাঠকদের কলাম")
                          .map((article) => (
                            <div 
                              key={article.id} 
                              onClick={() => {
                                setSelectedArticleId(article.id);
                                window.scrollTo({ top: 0, behavior: "smooth" });
                              }}
                              className="group flex items-start justify-between p-4 bg-white hover:bg-[#FAF8F5]/80 transition-all duration-200 cursor-pointer border-r border-b border-gray-200"
                            >
                              {/* Left Side: Title of the article */}
                              <div className="flex-1 pr-3 flex flex-col justify-between h-full min-h-[85px]">
                                <div>
                                  <h4 className="font-heading text-sm sm:text-[14px] font-black text-[#1A1A1A] leading-snug group-hover:text-[#D9383A] transition-colors line-clamp-3">
                                    {article.title}
                                  </h4>
                                </div>
                                <div className="flex items-center gap-2 mt-2 text-[9px] font-mono text-gray-400 font-bold uppercase">
                                  <span className="text-[#B38F4D]">কলম সৈনিক: {article.author}</span>
                                  <span>•</span>
                                  <span>{article.readTime}</span>
                                </div>
                              </div>

                              {/* Right Side: Small thumbnail image */}
                              <div className="w-20 h-14 sm:w-24 sm:h-16 flex-shrink-0 border border-gray-100 overflow-hidden bg-gray-50 rounded-sm">
                                <img
                                  src={article.image}
                                  alt={article.title}
                                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                  referrerPolicy="no-referrer"
                                />
                              </div>
                            </div>
                          ))}
                      </div>
                    ) : (
                      <div className="w-full text-center py-10 bg-white border-2 border-dashed border-gray-200">
                        <PenTool className="w-10 h-10 text-gray-400 mx-auto mb-2" />
                        <p className="font-heading text-sm font-bold text-gray-500">এখনো কোনো কলাম পোস্ট করা হয়নি!</p>
                        <p className="text-xs text-gray-400 mt-1">আপনার লেখাটি পাঠাতে উপরে 'পাঠকদের কলাম' বাটনে ক্লিক করুন।</p>
                      </div>
                    )}
                  </div>
                )}


              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Right Column: Interactive Sidebar Widgets */}
        <Sidebar
          onSelectArticle={(id) => {
            setSelectedArticleId(id);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          activeArticleId={selectedArticleId || undefined}
          siteSettings={siteSettings}
          articles={articles}
        />

      </div>

      {/* 📊 Portal Statistics Dashboard / Interactive Counter Section */}
      <div className="w-full bg-white border-3 border-[#1A1A1A] p-6 shadow-[5px_5px_0px_0px_rgba(26,26,26,1)] mt-12 mb-4">
        <h3 className="font-heading text-lg font-black text-[#1A1A1A] border-b-2 border-dashed border-gray-200 pb-3 mb-6 flex items-center gap-2">
          📊 ডিসকভার পাবনা ডিজিটাল বাতায়ন ড্যাশবোর্ড
        </h3>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="p-4 border-2 border-gray-100 bg-[#FAF8F5]/50 flex flex-col justify-center items-center">
            <span className="text-2xl sm:text-3xl font-black font-mono text-[#1A1A1A]">{toBanglaDigits("১৮৩২")}</span>
            <span className="text-[10px] font-black text-[#B38F4D] uppercase tracking-wider mt-1.5">জেলা প্রতিষ্ঠা</span>
          </div>
          <div className="p-4 border-2 border-gray-100 bg-[#FAF8F5]/50 flex flex-col justify-center items-center">
            <span className="text-2xl sm:text-3xl font-black font-mono text-[#1A1A1A]">{toBanglaDigits("৯")} টি</span>
            <span className="text-[10px] font-black text-[#B38F4D] uppercase tracking-wider mt-1.5">উপজেলা সমূহ</span>
          </div>
          <div className="p-4 border-2 border-gray-100 bg-[#FAF8F5]/50 flex flex-col justify-center items-center">
            <span className="text-2xl sm:text-3xl font-black font-mono text-[#1A1A1A]">{toBanglaDigits("১০০")}+</span>
            <span className="text-[10px] font-black text-[#B38F4D] uppercase tracking-wider mt-1.5">ঐতিহাসিক স্থান</span>
          </div>
          
          {/* Interactive Portal Like Counter */}
          <button 
            onClick={handleLikePortal}
            className={`p-4 border-2 transition-all flex flex-col justify-center items-center cursor-pointer select-none ${
              hasLiked 
                ? "bg-red-50 border-red-300 shadow-[2px_2px_0px_0px_rgba(239,68,68,1)] text-red-700" 
                : "bg-white border-gray-200 hover:border-[#1A1A1A] text-gray-700"
            }`}
          >
            <div className="flex items-center gap-1">
              <Heart className={`w-5 h-5 ${hasLiked ? "text-red-600 fill-red-600 animate-pulse" : "text-gray-400"}`} />
              <span className="text-2xl sm:text-3xl font-black font-mono text-[#1A1A1A]">{toBanglaDigits(likes)}</span>
            </div>
            <span className="text-[10px] font-black text-[#B38F4D] uppercase tracking-wider mt-1.5">পোর্টাল লাইক ও সাপোর্ট</span>
          </button>
        </div>
      </div>

      {/* 🏛️ Newspaper-Style Bento Footer */}
      <footer className="w-full bg-[#1A1A1A] text-[#FAF7F2] p-8 border-3 border-[#1A1A1A] shadow-[6px_6px_0px_0px_rgba(26,26,26,1)] mt-12 text-center relative overflow-hidden">
        {/* Subtle grid accent background */}
        <div className="absolute inset-0 bg-[radial-gradient(rgba(250,247,242,0.03)_1px,transparent_1px)] [background-size:12px_12px] opacity-30"></div>
        
        <div className="relative z-10 flex flex-col items-center gap-6">
          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 bg-[#B38F4D] text-white flex items-center justify-center font-black text-lg select-none border-2 border-[#FAF7F2] shadow-[2px_2px_0px_0px_#1A1A1A]">
              DP
            </div>
            <span className="font-heading text-2xl font-black uppercase tracking-tight text-[#FAF7F2]">
              Discover Pabna
            </span>
          </div>

          <p className="max-w-2xl text-xs sm:text-sm text-gray-400 font-medium leading-relaxed font-sans">
            ডিসকভার পাবনা উত্তরবঙ্গের প্রাচীন সংস্কৃতি, গৌরবময় ইতিহাস, প্রত্নতাত্ত্বিক কৃষ্টি, ঐতিহ্যবাহী ঘি-মিষ্টির স্বাদ এবং মনোরম নদীমাতা দর্শনীয় স্থানসমূহের প্রতি উৎসজ্ঞীকৃত একটি স্বাধীন ও প্রীমিয়াম ডিজিটাল প্ল্যাটফর্ম।
          </p>

          {/* 📬 Newsletter Subscription Section */}
          <div className="w-full max-w-lg bg-[#252525] border-2 border-[#B38F4D]/30 p-5 sm:p-6 shadow-[4px_4px_0px_0px_rgba(179,143,77,0.35)] text-center my-3">
            <h4 className="font-heading text-sm sm:text-base font-black text-[#E6C280] uppercase tracking-wider mb-1.5 flex items-center justify-center gap-2">
              <span className="w-1.5 h-4 bg-[#B38F4D] inline-block"></span>
              নিউজলেটার সাবস্ক্রিপশন
            </h4>
            <p className="text-[11px] sm:text-xs text-gray-300 mb-4 font-sans leading-relaxed max-w-md mx-auto">
              পাবনার গৌরবময় ইতিহাস, প্রত্নতাত্ত্বিক কৃষ্টি এবং সর্বশেষ খবরাখবর সরাসরি আপনার ইমেইলে পেতে এখনই সাবস্ক্রাইব করে রাখুন।
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
              <input
                type="email"
                value={subscriberEmail}
                onChange={(e) => setSubscriberEmail(e.target.value)}
                placeholder="আপনার ইমেইল ঠিকানা লিখুন..."
                className="flex-grow bg-[#151518] text-[#FAF7F2] placeholder-gray-500 text-xs px-3.5 py-2.5 border-2 border-[#FAF7F2]/10 focus:border-[#B38F4D] focus:ring-0 outline-none font-sans"
                required
              />
              <button
                type="submit"
                disabled={isSubscribing}
                className="bg-[#B38F4D] hover:bg-[#FAF7F2] hover:text-[#1A1A1A] text-[#FAF7F2] font-black text-xs uppercase px-5 py-2.5 transition-colors duration-200 flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {isSubscribing ? (
                  <span>লোড হচ্ছে...</span>
                ) : (
                  <>
                    <span>সাবস্ক্রাইব</span>
                    <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
            {subscribeStatus === "success" && (
              <p className="text-[11px] text-emerald-400 font-sans mt-3.5 font-bold flex items-center justify-center gap-1.5 animate-pulse">
                ✓ ধন্যবাদ! পাবনার ইতিহাস ও খবরের আপডেটের জন্য আপনার সাবস্ক্রিপশন সফল হয়েছে।
              </p>
            )}
            {subscribeStatus === "error" && (
              <p className="text-[11px] text-red-400 font-sans mt-3.5 font-bold flex items-center justify-center gap-1.5">
                ⚠ কোনো ত্রুটি ঘটেছে। অনুগ্রহ করে পুনরায় চেষ্টা করুন।
              </p>
            )}
          </div>

          {/* Social Links List */}
          <div className="flex flex-wrap justify-center gap-4.5 my-2">
            <a 
              href={siteSettings.facebookPageUrl} 
              target="_blank" 
              rel="noreferrer"
              className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-[#B38F4D] hover:bg-[#B38F4D] hover:text-white flex items-center justify-center transition-all text-[#FAF7F2] font-bold text-xs"
              title="Facebook Page"
            >
              FB
            </a>
            <a 
              href={siteSettings.facebookGroupUrl} 
              target="_blank" 
              rel="noreferrer"
              className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-[#B38F4D] hover:bg-[#B38F4D] hover:text-white flex items-center justify-center transition-all text-[#FAF7F2] font-bold text-xs"
              title="Facebook Group"
            >
              GP
            </a>
            <a 
              href={siteSettings.instagramUrl || "https://www.instagram.com/discoverpabna"} 
              target="_blank" 
              rel="noreferrer"
              className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-[#B38F4D] hover:bg-[#B38F4D] hover:text-white flex items-center justify-center transition-all text-[#FAF7F2] font-bold text-xs"
              title="Instagram"
            >
              IG
            </a>
            <a 
              href={siteSettings.youtubeUrl || "https://youtube.com/@DiscoverPabna"} 
              target="_blank" 
              rel="noreferrer"
              className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-[#B38F4D] hover:bg-[#B38F4D] hover:text-white flex items-center justify-center transition-all text-[#FAF7F2] font-bold text-xs"
              title="YouTube"
            >
              YT
            </a>
          </div>

          {/* Bottom attribution copyright rules */}
          <div className="w-full border-t border-white/10 pt-6 mt-2 flex flex-col md:flex-row justify-between items-center text-[10px] sm:text-xs text-gray-500 gap-4 font-sans font-bold">
            <span className="uppercase tracking-widest text-gray-400">© ২০২৬ DISCOVER PABNA | সর্বস্বত্ব সংরক্ষিত।</span>
            <div className="flex items-center gap-1.5 flex-wrap justify-center">
              <span>এডমিন ইমেইল: <strong className="text-[#FAF7F2]">{siteSettings.contactEmail || "rafiulitaly125@gmail.com"}</strong></span>
              <span className="text-gray-700 hidden sm:inline">|</span>
              <span>উচ্চ-মানসম্পন্ন প্রিমিয়াম রিয়্যাক্ট পোর্টাল</span>
            </div>
          </div>
        </div>
      </footer>

      {/* ✍️ Public Article Submission Modal Overlay */}
      <AnimatePresence>
        {isSubmitModalOpen && (
          <div className="fixed inset-0 bg-[#1A1A1A]/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 z-50 overflow-y-auto">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-xl bg-white border-3 border-[#1A1A1A] p-6 sm:p-8 shadow-[6px_6px_0px_0px_rgba(179,143,77,1)] relative"
            >
              <button 
                onClick={() => setIsSubmitModalOpen(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-[#1A1A1A]"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-12 h-12 bg-[#B38F4D]/10 text-[#B38F4D] flex items-center justify-center rounded-none mb-4 border border-[#B38F4D]/20">
                <PenTool className="w-5 h-5" />
              </div>

              <h3 className="font-heading text-lg sm:text-xl font-black text-[#1A1A1A] mb-1">
                আপনার লেখা জমা দিন (Reader Submission)
              </h3>
              <p className="text-xs text-gray-500 mb-6 font-semibold">
                পাবনার গৌরবময় কৃষ্টি ও সংস্কৃতি নিয়ে আপনার যেকোনো রচনা পাঠান। অ্যাডমিন রিভিউ করে দ্রুত প্রকাশ করবেন।
              </p>

              <form onSubmit={handleReaderSubmit} className="space-y-4 text-left">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-wider text-gray-500 block mb-1">আপনার সম্পূর্ণ নাম</label>
                    <input
                      type="text"
                      required
                      placeholder="যেমন: মোঃ আহসান হাবীব"
                      value={submitFormData.author}
                      onChange={(e) => setSubmitFormData({ ...submitFormData, author: e.target.value })}
                      className="w-full bg-[#FAF8F5] border-2 border-gray-200 p-2.5 text-xs sm:text-sm font-bold focus:outline-none focus:border-[#1A1A1A] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-black uppercase tracking-wider text-gray-500 block mb-1">লেখার বিষয় / কন্টেন্ট বিভাগ</label>
                    <select
                      value={submitFormData.category}
                      onChange={(e) => setSubmitFormData({ ...submitFormData, category: e.target.value })}
                      className="w-full bg-[#FAF8F5] border-2 border-gray-200 p-2.5 text-xs sm:text-sm font-bold focus:outline-none focus:border-[#1A1A1A] focus:bg-white"
                    >
                      {ARTICLE_CATEGORIES.filter((cat) => cat !== "সব খবর" && cat !== "পাঠকদের কলাম").map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                      <option value="অন্যান্য কলাম">অন্যান্য কলাম</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-wider text-gray-500 block mb-1">মোবাইল নম্বর (যোগাযোগের জন্য)</label>
                    <input
                      type="tel"
                      placeholder="যেমন: ০১৭XXXXXXXX"
                      value={submitFormData.mobile}
                      onChange={(e) => setSubmitFormData({ ...submitFormData, mobile: e.target.value })}
                      className="w-full bg-[#FAF8F5] border-2 border-gray-200 p-2.5 text-xs sm:text-sm font-bold focus:outline-none focus:border-[#1A1A1A] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-black uppercase tracking-wider text-gray-500 block mb-1">ইমেইল এড্রেস (ঐচ্ছিক)</label>
                    <input
                      type="email"
                      placeholder="যেমন: name@example.com"
                      value={submitFormData.email}
                      onChange={(e) => setSubmitFormData({ ...submitFormData, email: e.target.value })}
                      className="w-full bg-[#FAF8F5] border-2 border-gray-200 p-2.5 text-xs sm:text-sm font-bold focus:outline-none focus:border-[#1A1A1A] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-black uppercase tracking-wider text-gray-500 block mb-1">গল্পের আকর্ষণীয় শিরোনাম</label>
                  <input
                    type="text"
                    required
                    placeholder="যেমন: রূপসী পাবনার প্রাচীন কুতুব মিনার..."
                    value={submitFormData.title}
                    onChange={(e) => setSubmitFormData({ ...submitFormData, title: e.target.value })}
                    className="w-full bg-[#FAF8F5] border-2 border-gray-200 p-2.5 text-xs sm:text-sm font-bold focus:outline-none focus:border-[#1A1A1A] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-black uppercase tracking-wider text-gray-500 block mb-1">বিস্তারিত গল্প / নিবন্ধ কন্টেন্ট</label>
                  <textarea
                    required
                    placeholder="আপনার লেখাটি বিস্তারিতভাবে এখানে লিখুন..."
                    rows={5}
                    value={submitFormData.content}
                    onChange={(e) => setSubmitFormData({ ...submitFormData, content: e.target.value })}
                    className="w-full bg-[#FAF8F5] border-2 border-gray-200 p-2.5 text-xs sm:text-sm font-medium focus:outline-none focus:border-[#1A1A1A] focus:bg-white resize-none"
                  />
                </div>

                {/* 📸 Image Upload / Link Section */}
                <div className="bg-[#FAF9F5] border-2 border-gray-200 p-4">
                  <div className="flex justify-between items-center mb-2.5">
                    <label className="text-[10px] font-black uppercase text-gray-500 tracking-wider">গল্পের প্রাসঙ্গিক ছবি (Image Upload)</label>
                    <div className="flex bg-gray-100 p-0.5 border border-gray-300">
                      <button
                        type="button"
                        onClick={() => setSubmitImageMode("upload")}
                        className={`px-3 py-1 text-[9px] font-black uppercase transition-all cursor-pointer ${
                          submitImageMode === "upload" 
                            ? "bg-[#1A1A1A] text-white" 
                            : "text-gray-500 hover:text-[#1A1A1A]"
                        }`}
                      >
                        আপলোড
                      </button>
                      <button
                        type="button"
                        onClick={() => setSubmitImageMode("url")}
                        className={`px-3 py-1 text-[9px] font-black uppercase transition-all cursor-pointer ${
                          submitImageMode === "url" 
                            ? "bg-[#1A1A1A] text-white" 
                            : "text-gray-500 hover:text-[#1A1A1A]"
                        }`}
                      >
                        ওয়েব লিংক (URL)
                      </button>
                    </div>
                  </div>

                  {submitImageMode === "upload" ? (
                    <div className="space-y-3">
                      <div
                        onDragEnter={handleSubmitDrag}
                        onDragOver={handleSubmitDrag}
                        onDragLeave={handleSubmitDrag}
                        onDrop={handleSubmitDrop}
                        className={`border-2 border-dashed rounded-none p-5 text-center transition-all relative ${
                          submitDragActive 
                            ? "border-[#B38F4D] bg-[#B38F4D]/5" 
                            : "border-gray-300 bg-white hover:border-gray-400"
                        }`}
                      >
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleSubmitFileInput}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        />
                        <div className="flex flex-col items-center justify-center gap-1.5 pointer-events-none">
                          <div className="w-8 h-8 bg-[#B38F4D]/10 text-[#B38F4D] flex items-center justify-center border border-[#B38F4D]/20">
                            <Upload className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="text-[11px] font-black text-[#1A1A1A]">
                              ছবিটি এখানে ড্র্যাগ করে ছেড়ে দিন অথবা ব্রাউজ করুন
                            </p>
                            <p className="text-[9px] text-gray-400 font-bold mt-0.5">
                              JPEG, PNG ফরম্যাট (মোবাইল ক্যামেরা ছবিও চলবে)
                            </p>
                          </div>
                        </div>
                      </div>

                      {isSubmitCompressing && (
                        <div className="text-[11px] font-bold text-[#B38F4D] flex items-center gap-2 justify-center py-1">
                          <span className="w-3.5 h-3.5 border-2 border-[#B38F4D] border-t-transparent animate-spin"></span>
                          ছবিটি অপ্টিমাইজ হচ্ছে, অনুগ্রহ করে অপেক্ষা করুন...
                        </div>
                      )}

                      {submitFormData.image && !isSubmitCompressing && (
                        <div className="flex items-center gap-3 p-2 bg-white border border-gray-200">
                          <div className="w-16 h-12 bg-gray-100 border border-gray-300 flex-shrink-0">
                            <img 
                              src={submitFormData.image} 
                              alt="Upload preview" 
                              className="w-full h-full object-cover" 
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[9px] font-black text-[#1A1A1A] uppercase tracking-wider">ছবি প্রিভিউ</p>
                            <p className="text-[8px] text-gray-400 font-bold truncate">
                              আপলোড সম্পন্ন হয়েছে!
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setSubmitFormData((prev) => ({ ...prev, image: "" }))}
                            className="text-[9px] font-black text-red-600 hover:bg-red-50 px-2.5 py-1 border border-red-200 transition-colors cursor-pointer"
                          >
                            মুছে ফেলুন
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <input
                        type="url"
                        value={submitFormData.image.startsWith("data:") ? "" : submitFormData.image}
                        onChange={(e) => setSubmitFormData({ ...submitFormData, image: e.target.value })}
                        placeholder="অনলাইন ইমেজের URL দিন (যেমন: https://...)"
                        className="w-full bg-white border-2 border-gray-200 p-2 text-xs font-bold focus:outline-none focus:border-[#1A1A1A]"
                      />
                      {submitFormData.image && !submitFormData.image.startsWith("data:") && (
                        <div className="flex items-center gap-2 bg-white p-1.5 border border-gray-200">
                          <img 
                            src={submitFormData.image} 
                            alt="" 
                            className="w-8 h-8 object-cover border border-gray-300" 
                            referrerPolicy="no-referrer"
                          />
                          <span className="text-[9px] font-bold text-gray-400">অনলাইন ইমেজ লিংক সংযুক্ত</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#1A1A1A] hover:bg-[#B38F4D] text-white font-black uppercase py-3 text-xs tracking-widest transition-all shadow-[3px_3px_0px_0px_#B38F4D] cursor-pointer"
                >
                  নিবন্ধটি জমা দিন ➔
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 🎉 Reader Submission Success Modal */}
      <AnimatePresence>
        {showSubmitSuccess && (
          <div className="fixed inset-0 bg-[#1A1A1A]/85 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-sm bg-white border-3 border-[#1A1A1A] p-6 text-center shadow-[6px_6px_0px_0px_#10B981]"
            >
              <div className="w-12 h-12 bg-green-50 text-green-600 flex items-center justify-center mx-auto border border-green-200 mb-4 rounded-none">
                <CheckCircle className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-lg font-black text-[#1A1A1A] mb-1">
                সফলভাবে জমা হয়েছে!
              </h3>
              <p className="text-xs text-gray-500 font-bold mb-6 leading-relaxed">
                আপনার লেখাটি আমাদের ডাটাবেজে সংরক্ষিত হয়েছে। অ্যাডমিন রিভিউ টিম লেখাটি অনুমোদন করলেই এটি পাবলিকালি লাইভ দেখা যাবে। ধন্যবাদ!
              </p>
              <button
                onClick={() => setShowSubmitSuccess(false)}
                className="w-full bg-[#1A1A1A] hover:bg-green-600 text-white font-black uppercase py-2.5 text-xs transition-colors cursor-pointer"
              >
                ঠিক আছে
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 🛠️ Admin Control Panel Modal with live data binding */}
      <AnimatePresence>
        {isAdminOpen && (
          <AdminPanel 
            articles={articles} 
            tickerItems={tickerItems}
            submissions={submissions}
            siteSettings={siteSettings}
            onClose={() => setIsAdminOpen(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
