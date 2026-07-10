import React, { useState, useEffect, useRef } from "react";
import { Article, TickerItem, ViewerSubmission, SiteSettings } from "../types";
import { 
  saveArticle, 
  removeArticle,
  saveTickerItem,
  removeTickerItem,
  saveSubmission,
  removeSubmission,
  saveSiteSettings
} from "../dbService";
import { ARTICLE_CATEGORIES } from "../data";
import { 
  Lock, 
  LogOut, 
  Plus, 
  Edit2, 
  Trash2, 
  Save, 
  X, 
  Eye, 
  FileText, 
  Check, 
  Upload, 
  AlertCircle,
  Megaphone,
  UserCheck,
  Clock,
  ExternalLink,
  Settings,
  Phone,
  Mail,
  Bold,
  Italic,
  Heading,
  List,
  Link,
  Image as ImageIcon
} from "lucide-react";
import { motion } from "motion/react";

interface AdminPanelProps {
  articles: Article[];
  tickerItems: TickerItem[];
  submissions: ViewerSubmission[];
  siteSettings?: SiteSettings;
  onClose: () => void;
}

export default function AdminPanel({ articles, tickerItems, submissions, siteSettings, onClose }: AdminPanelProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminId, setAdminId] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  // Navigation state
  const [activeTab, setActiveTab] = useState<"articles" | "ticker" | "submissions" | "settings">("articles");

  // Site Settings state
  const [settingsForm, setSettingsForm] = useState({
    facebookPageUrl: siteSettings?.facebookPageUrl || "https://www.facebook.com/DiscoverPabna",
    facebookGroupUrl: siteSettings?.facebookGroupUrl || "https://www.facebook.com/groups/discoverpabna",
    instagramUrl: siteSettings?.instagramUrl || "https://www.instagram.com/discoverpabna",
    youtubeUrl: siteSettings?.youtubeUrl || "https://youtube.com/@DiscoverPabna",
    contactEmail: siteSettings?.contactEmail || "rafiulitaly125@gmail.com",
    headerSliderImages: siteSettings?.headerSliderImages || []
  });

  useEffect(() => {
    if (siteSettings) {
      setSettingsForm({
        facebookPageUrl: siteSettings.facebookPageUrl,
        facebookGroupUrl: siteSettings.facebookGroupUrl,
        instagramUrl: siteSettings.instagramUrl || "https://www.instagram.com/discoverpabna",
        youtubeUrl: siteSettings.youtubeUrl || "https://youtube.com/@DiscoverPabna",
        contactEmail: siteSettings.contactEmail || "rafiulitaly125@gmail.com",
        headerSliderImages: siteSettings.headerSliderImages || []
      });
    }
  }, [siteSettings]);

  // Article Form State
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState({
    id: "",
    title: "",
    titleEn: "",
    excerpt: "",
    content: "",
    category: ARTICLE_CATEGORIES[1],
    image: "",
    author: "পাবনা সম্পাদক",
    readTime: "৪ মিনিট",
    tags: "",
    featured: false,
    extraImages: [] as string[]
  });

  // Ticker Item Form State
  const [editingTicker, setEditingTicker] = useState<TickerItem | null>(null);
  const [tickerText, setTickerText] = useState("");
  const [tickerIsImportant, setTickerIsImportant] = useState(false);

  // Image Upload / Drag and Drop States
  const [imageMode, setImageMode] = useState<"upload" | "url">("upload");
  const [isCompressing, setIsCompressing] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  // Header banner slider states
  const [sliderInputMode, setSliderInputMode] = useState<"upload" | "url">("upload");
  const [sliderUrlInput, setSliderUrlInput] = useState("");

  const [notification, setNotification] = useState("");

  // Refs and handlers for the rich text editor inside the article form
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const contentImageInputRef = useRef<HTMLInputElement>(null);

  const insertTextAtCursor = (beforeText: string, afterText: string = "") => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const startPos = textarea.selectionStart;
    const endPos = textarea.selectionEnd;
    const text = formData.content;

    const selectedText = text.substring(startPos, endPos);
    const replacement = beforeText + selectedText + afterText;

    const newContent = text.substring(0, startPos) + replacement + text.substring(endPos);
    setFormData((prev) => ({ ...prev, content: newContent }));

    // Refocus and select inserted text
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(
        startPos + beforeText.length,
        startPos + beforeText.length + selectedText.length
      );
    }, 10);
  };

  const handleContentImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (!file.type.startsWith("image/")) {
        alert("দয়া করে শুধুমাত্র ছবি আপলোড করুন!");
        return;
      }
      setIsCompressing(true);
      try {
        const compressedBase64 = await compressImage(file);
        insertTextAtCursor(`\n\n![${file.name.split(".")[0] || "ছবি"}](${compressedBase64})\n\n`);
      } catch (error) {
        console.error("Content image compression error: ", error);
        alert("ছবি প্রসেস করতে সমস্যা হয়েছে। অন্য কোনো ছবি দিয়ে চেষ্টা করুন।");
      } finally {
        setIsCompressing(false);
        // Clear input value so same image can be uploaded again if needed
        e.target.value = "";
      }
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminId.trim() === "admin" && password === "pabna2026") {
      setIsAuthenticated(true);
      setLoginError("");
    } else {
      setLoginError("ভুল অ্যাডমিন আইডি অথবা পাসওয়ার্ড! আবার চেষ্টা করুন।");
    }
  };

  const compressImage = (file: File): Promise<string> => {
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

  const handleImageFile = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("দয়া করে শুধুমাত্র ছবি আপলোড করুন!");
      return;
    }
    setIsCompressing(true);
    try {
      const compressedDataUrl = await compressImage(file);
      setFormData((prev) => ({ ...prev, image: compressedDataUrl }));
    } catch (error) {
      console.error("Image compression error: ", error);
      alert("ছবি প্রসেস করতে সমস্যা হয়েছে। অন্য কোনো ছবি দিয়ে চেষ্টা করুন।");
    } finally {
      setIsCompressing(false);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      await handleImageFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      await handleImageFile(e.target.files[0]);
    }
  };

  const handleOpenAdd = () => {
    setEditingArticle(null);
    setFormData({
      id: "",
      title: "",
      titleEn: "",
      excerpt: "",
      content: "",
      category: ARTICLE_CATEGORIES[1],
      image: "https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?auto=format&fit=crop&w=800&q=80",
      author: "অ্যাডমিন সম্পাদক",
      readTime: "৫ মিনিট",
      tags: "পাবনা, ঐতিহ্য",
      featured: false,
      extraImages: []
    });
    setImageMode("url");
    setIsFormOpen(true);
  };

  const handleOpenEdit = (article: Article) => {
    setEditingArticle(article);
    setFormData({
      id: article.id,
      title: article.title,
      titleEn: article.titleEn || "",
      excerpt: article.excerpt,
      content: article.content,
      category: article.category,
      image: article.image,
      author: article.author,
      readTime: article.readTime,
      tags: article.tags.join(", "),
      featured: !!article.featured,
      extraImages: article.extraImages || []
    });
    
    if (article.image.startsWith("data:image")) {
      setImageMode("upload");
    } else {
      setImageMode("url");
    }
    
    setIsFormOpen(true);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const articleId = formData.id.trim() || formData.titleEn
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") || `article-${Date.now()}`;

    const newArticle: Article = {
      id: articleId,
      title: formData.title,
      titleEn: formData.titleEn,
      excerpt: formData.excerpt,
      content: formData.content,
      category: formData.category,
      image: formData.image,
      author: formData.author,
      date: new Date().toLocaleDateString("bn-BD", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      readTime: formData.readTime,
      tags: formData.tags.split(",").map(t => t.trim()).filter(Boolean),
      featured: formData.featured,
      extraImages: formData.extraImages
    };

    try {
      await saveArticle(newArticle);
      showToast("সফলভাবে গল্পটি সংরক্ষণ করা হয়েছে! ✓");
      setIsFormOpen(false);
    } catch (err) {
      console.error(err);
      let errorDetail = "";
      if (err instanceof Error) {
        try {
          const parsed = JSON.parse(err.message);
          errorDetail = parsed.error || err.message;
        } catch {
          errorDetail = err.message;
        }
      } else {
        errorDetail = String(err);
      }
      alert(`সংরক্ষণ ব্যর্থ হয়েছে!\nত্রুটি: ${errorDetail}`);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("আপনি কি নিশ্চিতভাবে এই গল্পটি ডিলিট করতে চান? এটি পুনরুদ্ধার করা যাবে না।")) {
      try {
        await removeArticle(id);
        showToast("সফলভাবে গল্পটি মুছে ফেলা হয়েছে! ✓");
      } catch (err) {
        console.error(err);
        alert("গল্পটি মুছতে ত্রুটি হয়েছে!");
      }
    }
  };

  // Ticker News Submit
  const handleTickerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tickerText.trim()) return;

    const itemId = editingTicker?.id || `ticker-${Date.now()}`;
    const tickerItem: TickerItem = {
      id: itemId,
      text: tickerText.trim(),
      isImportant: tickerIsImportant
    };

    try {
      await saveTickerItem(tickerItem);
      showToast(editingTicker ? "ব্রেকিং নিউজ আপডেট করা হয়েছে! ✓" : "নতুন ব্রেকিং নিউজ যুক্ত করা হয়েছে! ✓");
      setTickerText("");
      setTickerIsImportant(false);
      setEditingTicker(null);
    } catch (err) {
      console.error(err);
      alert("ব্রেকিং নিউজ সংরক্ষণ ব্যর্থ হয়েছে!");
    }
  };

  const handleEditTicker = (item: TickerItem) => {
    setEditingTicker(item);
    setTickerText(item.text);
    setTickerIsImportant(!!item.isImportant);
  };

  const handleDeleteTicker = async (id: string) => {
    if (confirm("আপনি কি নিশ্চিতভাবে এই নিউজটি ডিলিট করতে চান?")) {
      try {
        await removeTickerItem(id);
        showToast("ব্রেকিং নিউজ মুছে ফেলা হয়েছে! ✓");
      } catch (err) {
        console.error(err);
        alert("মুছে ফেলতে ত্রুটি হয়েছে!");
      }
    }
  };

  // Submissions Control
  const handleApproveSubmission = async (submission: ViewerSubmission) => {
    const updated = {
      ...submission,
      approved: true
    };
    try {
      await saveSubmission(updated);
      
      // Also post as a standard Article under "পাঠকদের কলাম" category
      const readerArticle: Article = {
        id: submission.id,
        title: submission.title,
        titleEn: `reader-column-${submission.id}`,
        excerpt: submission.content.substring(0, 150) + (submission.content.length > 150 ? "..." : ""),
        content: submission.content,
        category: "পাঠকদের কলাম",
        image: submission.image || "https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?auto=format&fit=crop&w=800&q=80",
        author: submission.author,
        date: submission.date,
        readTime: "৩ মিনিট",
        tags: ["পাঠক_কলাম", "পাবনা", submission.category || "পাঠকদের_কলাম"],
        featured: false
      };
      await saveArticle(readerArticle);
      
      showToast("লেখকের গল্পটি অনুমোদন করা হয়েছে! এটি এখন পাবলিকলি দেখা যাবে। ✓");
    } catch (err) {
      console.error(err);
      alert("অনুমোদন করতে ত্রুটি হয়েছে!");
    }
  };

  const handleUnapproveSubmission = async (submission: ViewerSubmission) => {
    const updated = {
      ...submission,
      approved: false
    };
    try {
      await saveSubmission(updated);
      await removeArticle(submission.id);
      showToast("গল্পটির অনুমোদন বাতিল করা হয়েছে! ✓");
    } catch (err) {
      console.error(err);
      alert("অনুমোদন বাতিল করতে ত্রুটি হয়েছে!");
    }
  };

  const handleDeleteSubmission = async (id: string) => {
    if (confirm("আপনি কি নিশ্চিতভাবে এই লেখাটি বাতিল ও ডিলিট করতে চান?")) {
      try {
        await removeSubmission(id);
        await removeArticle(id);
        showToast("পাঠকের লেখাটি মুছে ফেলা হয়েছে! ✓");
      } catch (err) {
        console.error(err);
        alert("মুছে ফেলতে ত্রুটি হয়েছে!");
      }
    }
  };

  const showToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(""), 4000);
  };

  return (
    <div className="fixed inset-0 bg-[#1A1A1A]/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 z-50 overflow-y-auto">
      
      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-6 right-6 bg-[#10B981] text-white font-bold text-xs sm:text-sm px-6 py-3 border-2 border-[#1A1A1A] shadow-[4px_4px_0px_0px_#1A1A1A] z-50 flex items-center gap-2">
          <Check className="w-4 h-4" /> {notification}
        </div>
      )}

      {!isAuthenticated ? (
        // 🔒 Admin Login Modal Card
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-full max-w-md bg-white border-3 border-[#1A1A1A] p-6 sm:p-8 shadow-[6px_6px_0px_0px_rgba(179,143,77,1)] text-center relative"
        >
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-[#1A1A1A]"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-12 h-12 bg-[#B38F4D] text-white flex items-center justify-center mx-auto rounded-none mb-4 border-2 border-[#1A1A1A] shadow-[2px_2px_0px_0px_#1A1A1A]">
            <Lock className="w-5 h-5" />
          </div>

          <h3 className="font-heading text-xl sm:text-2xl font-black text-[#1A1A1A] mb-1">
            অ্যাডমিন নিয়ন্ত্রণ কক্ষ
          </h3>
          <p className="text-xs text-gray-500 mb-6 font-semibold">
            Discover Pabna পোর্টাল আপডেট করার জন্য লগইন করুন
          </p>

          <form onSubmit={handleLogin} className="space-y-4 text-left">
            <div>
              <label className="text-[10px] font-black uppercase tracking-wider text-gray-500 block mb-1">অ্যাডমিন আইডি</label>
              <input
                type="text"
                required
                placeholder="অ্যাডমিন আইডি লিখুন..."
                value={adminId}
                onChange={(e) => setAdminId(e.target.value)}
                className="w-full bg-[#FAF8F5] border-2 border-gray-200 p-2.5 text-sm font-bold focus:outline-none focus:border-[#1A1A1A] focus:bg-white"
              />
            </div>
            <div>
              <label className="text-[10px] font-black uppercase tracking-wider text-gray-500 block mb-1">নিরাপত্তা পাসওয়ার্ড</label>
              <input
                type="password"
                required
                placeholder="নিরাপত্তা পাসওয়ার্ড লিখুন..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#FAF8F5] border-2 border-gray-200 p-2.5 text-sm font-bold focus:outline-none focus:border-[#1A1A1A] focus:bg-white"
              />
            </div>

            {loginError && (
              <p className="text-xs text-red-600 font-bold bg-red-50 p-2.5 border border-red-200">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-[#1A1A1A] hover:bg-[#B38F4D] text-white font-black uppercase py-3 text-xs tracking-widest transition-all shadow-[3px_3px_0px_0px_#B38F4D]"
            >
              প্রবেশ করুন ➔
            </button>
          </form>
        </motion.div>
      ) : (
        // 🛠️ Logged In Dashboard Card
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-full max-w-4xl bg-white border-3 border-[#1A1A1A] shadow-[8px_8px_0px_0px_rgba(179,143,77,1)] flex flex-col h-[85vh] sm:h-[80vh] overflow-hidden"
        >
          {/* Header Bar */}
          <div className="bg-[#1A1A1A] text-white p-4 sm:p-5 flex justify-between items-center flex-shrink-0 border-b border-gray-800">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#B38F4D] text-white border border-white flex items-center justify-center font-black text-xs">
                CP
              </div>
              <div>
                <h3 className="font-heading text-base sm:text-lg font-black text-[#FAF7F2]">অ্যাডমিন বাতায়ন ড্যাশবোর্ড</h3>
                <span className="text-[9px] text-gray-400 uppercase tracking-widest font-bold">Discover Pabna রিয়েল-টাইম কন্ট্রোলার</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsAuthenticated(false)}
                className="text-xs font-bold text-gray-400 hover:text-white flex items-center gap-1.5 transition-colors"
                title="লগআউট"
              >
                <LogOut className="w-4 h-4" /> লগআউট
              </button>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* 📂 Admin Navigation Tabs Row */}
          <div className="bg-[#FAF8F5] border-b-2 border-[#1A1A1A] px-4 py-2.5 flex flex-wrap gap-2 flex-shrink-0 select-none">
            <button
              onClick={() => { setActiveTab("articles"); setIsFormOpen(false); }}
              className={`px-4 py-1.5 text-xs font-black border-2 transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === "articles"
                  ? "bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-[2px_2px_0px_0px_#B38F4D]"
                  : "bg-white border-gray-200 text-gray-700 hover:border-[#1A1A1A]"
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              গল্পসমূহ ({articles.length})
            </button>
            <button
              onClick={() => { setActiveTab("ticker"); setIsFormOpen(false); }}
              className={`px-4 py-1.5 text-xs font-black border-2 transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === "ticker"
                  ? "bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-[2px_2px_0px_0px_#B38F4D]"
                  : "bg-white border-gray-200 text-gray-700 hover:border-[#1A1A1A]"
              }`}
            >
              <Megaphone className="w-3.5 h-3.5" />
              ব্রেকিং নিউজ ({tickerItems.length})
            </button>
            <button
              onClick={() => { setActiveTab("submissions"); setIsFormOpen(false); }}
              className={`px-4 py-1.5 text-xs font-black border-2 transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === "submissions"
                  ? "bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-[2px_2px_0px_0px_#B38F4D]"
                  : "bg-white border-gray-200 text-gray-700 hover:border-[#1A1A1A]"
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              পাঠকদের লেখা ({submissions.length})
              {submissions.some(s => !s.approved) && (
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping inline-block"></span>
              )}
            </button>
            <button
              onClick={() => { setActiveTab("settings"); setIsFormOpen(false); }}
              className={`px-4 py-1.5 text-xs font-black border-2 transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === "settings"
                  ? "bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-[2px_2px_0px_0px_#B38F4D]"
                  : "bg-white border-gray-200 text-gray-700 hover:border-[#1A1A1A]"
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
              পোর্টাল সেটিংস
            </button>
          </div>

          {/* Form Modal overlay within dashboard (Only applicable to Article Tab) */}
          {activeTab === "articles" && isFormOpen ? (
            <form onSubmit={handleFormSubmit} className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-4 bg-[#FAF9F5]">
              <div className="flex justify-between items-center border-b border-gray-200 pb-3 mb-2">
                <h4 className="font-heading text-md font-black text-[#1A1A1A] flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#B38F4D]" />
                  {editingArticle ? "গল্প পরিবর্তন / এডিট করুন" : "নতুন তথ্যবহুল গল্প তৈরি করুন"}
                </h4>
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="text-xs font-bold text-gray-500 hover:text-[#1A1A1A] border border-gray-300 bg-white px-2.5 py-1"
                >
                  বাতিল করুন
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-black uppercase text-gray-500 block mb-1">গল্পের শিরোনাম (বাংলা)</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="যেমন: শতবর্ষের সাক্ষী হার্ডিঞ্জ ব্রিজ..."
                    className="w-full bg-white border-2 border-gray-200 p-2.5 text-xs sm:text-sm font-bold focus:outline-none focus:border-[#1A1A1A]"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase text-gray-500 block mb-1">গল্পের শিরোনাম (ইংরেজী - স্ল্যাগ তৈরির জন্য)</label>
                  <input
                    type="text"
                    required
                    value={formData.titleEn}
                    onChange={(e) => setFormData({ ...formData, titleEn: e.target.value })}
                    placeholder="যেমন: Hardinge Bridge Century Marvel"
                    className="w-full bg-white border-2 border-gray-200 p-2.5 text-xs sm:text-sm font-bold focus:outline-none focus:border-[#1A1A1A]"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-black uppercase text-gray-500 block mb-1">বিভাগ / ক্যাটাগরি</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-white border-2 border-gray-200 p-2.5 text-xs sm:text-sm font-bold focus:outline-none focus:border-[#1A1A1A]"
                  >
                    {ARTICLE_CATEGORIES.slice(1).map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-2 bg-white border-2 border-gray-200 p-4">
                  <div className="flex justify-between items-center mb-3">
                    <label className="text-[10px] font-black uppercase text-gray-500 tracking-wider">গল্পের প্রধান ছবি (Feature Image)</label>
                    <div className="flex bg-gray-100 p-0.5 border border-gray-300">
                      <button
                        type="button"
                        onClick={() => setImageMode("upload")}
                        className={`px-3 py-1 text-[10px] font-black uppercase transition-all ${
                          imageMode === "upload" 
                            ? "bg-[#1A1A1A] text-white" 
                            : "text-gray-500 hover:text-[#1A1A1A]"
                        }`}
                      >
                        ছবি আপলোড করুন
                      </button>
                      <button
                        type="button"
                        onClick={() => setImageMode("url")}
                        className={`px-3 py-1 text-[10px] font-black uppercase transition-all ${
                          imageMode === "url" 
                            ? "bg-[#1A1A1A] text-white" 
                            : "text-gray-500 hover:text-[#1A1A1A]"
                        }`}
                      >
                        ওয়েব লিংক (URL)
                      </button>
                    </div>
                  </div>

                  {imageMode === "upload" ? (
                    <div className="space-y-3">
                      <div
                        onDragEnter={handleDrag}
                        onDragOver={handleDrag}
                        onDragLeave={handleDrag}
                        onDrop={handleDrop}
                        className={`border-2 border-dashed rounded-none p-6 text-center transition-all relative ${
                          dragActive 
                            ? "border-[#B38F4D] bg-[#B38F4D]/5" 
                            : "border-gray-300 bg-[#FAF9F5] hover:border-gray-400"
                        }`}
                      >
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileInput}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        />
                        <div className="flex flex-col items-center justify-center gap-2 pointer-events-none">
                          <div className="w-10 h-10 bg-[#B38F4D]/10 text-[#B38F4D] flex items-center justify-center border border-[#B38F4D]/20">
                            <Upload className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="text-xs font-black text-[#1A1A1A]">
                              ছবিটি এখানে ড্র্যাগ করে ছেড়ে দিন অথবা ব্রাউজ করুন
                            </p>
                            <p className="text-[10px] text-gray-400 font-bold mt-1">
                              JPEG, PNG ফরম্যাট (অটো-কম্প্রেস করে ডাটাবেজে স্টোর হবে)
                            </p>
                          </div>
                        </div>
                      </div>

                      {isCompressing && (
                        <div className="text-xs font-bold text-[#B38F4D] flex items-center gap-2 justify-center py-2">
                          <span className="w-4 h-4 border-2 border-[#B38F4D] border-t-transparent animate-spin"></span>
                          ছবিটি অপ্টিমাইজ ও কম্প্রেস হচ্ছে, দয়া করে অপেক্ষা করুন...
                        </div>
                      )}

                      {formData.image && !isCompressing && (
                        <div className="flex items-center gap-4 p-3 bg-[#FAF9F5] border border-gray-200">
                          <div className="w-20 h-16 bg-gray-100 border border-gray-300 flex-shrink-0">
                            <img 
                              src={formData.image} 
                              alt="Upload preview" 
                              className="w-full h-full object-cover" 
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[10px] font-black text-[#1A1A1A] uppercase tracking-wider">ছবি প্রিভিউ</p>
                            <p className="text-[9px] text-gray-500 font-bold truncate mt-0.5">
                              {formData.image.startsWith("data:") 
                                ? `কম্প্রেসড ডাটা সাইজ: ~${Math.round((formData.image.length * 3) / 4 / 1024)} KB` 
                                : "ওয়েব রিসোর্স"}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setFormData((prev) => ({ ...prev, image: "" }))}
                            className="text-[10px] font-black text-red-600 hover:bg-red-50 px-2.5 py-1.5 border border-red-200 transition-colors"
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
                        value={formData.image.startsWith("data:") ? "" : formData.image}
                        onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                        placeholder="অনলাইন ইমেজের URL দিন (যেমন: https://images.unsplash.com/...)"
                        className="w-full bg-white border-2 border-gray-200 p-2.5 text-xs sm:text-sm font-bold focus:outline-none focus:border-[#1A1A1A]"
                      />
                      {formData.image && !formData.image.startsWith("data:") && (
                        <div className="flex items-center gap-3 mt-2 bg-[#FAF9F5] p-2 border border-gray-200">
                          <img 
                            src={formData.image} 
                            alt="" 
                            className="w-10 h-10 object-cover border border-gray-300" 
                            referrerPolicy="no-referrer"
                          />
                          <span className="text-[9px] font-bold text-gray-500 truncate">{formData.image}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div>
                  <label className="text-[10px] font-black uppercase text-gray-500 block mb-1">লেখক / সূত্র</label>
                  <input
                    type="text"
                    required
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    placeholder="যেমন: পাবনা ইতিহাস গবেষক"
                    className="w-full bg-white border-2 border-gray-200 p-2.5 text-xs sm:text-sm font-bold focus:outline-none focus:border-[#1A1A1A]"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-black uppercase text-gray-500 block mb-1">পঠিত সময়</label>
                  <input
                    type="text"
                    required
                    value={formData.readTime}
                    onChange={(e) => setFormData({ ...formData, readTime: e.target.value })}
                    placeholder="যেমন: ৫ মিনিট"
                    className="w-full bg-white border-2 border-gray-200 p-2.5 text-xs sm:text-sm font-bold focus:outline-none focus:border-[#1A1A1A]"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="text-[10px] font-black uppercase text-gray-500 block mb-1">সংক্ষিপ্ত পরিচিতি (Excerpt - ৩ লাইন)</label>
                  <textarea
                    required
                    value={formData.excerpt}
                    onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                    rows={2}
                    placeholder="গল্পের মূল আকর্ষণ এক নজরে লেখার জন্য..."
                    className="w-full bg-white border-2 border-gray-200 p-2.5 text-xs sm:text-sm font-bold focus:outline-none focus:border-[#1A1A1A]"
                  />
                </div>

                <div className="md:col-span-2 flex flex-col">
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-[10px] font-black uppercase text-gray-500 block">বিস্তারিত গল্প (পূর্ণ কন্টেন্ট)</label>
                    <span className="text-[9px] font-bold text-gray-400 bg-gray-100 px-2 py-0.5 border border-gray-200">
                      মার্কডাউন এবং ইমেজ সমর্থিত
                    </span>
                  </div>
                  
                  {/* Neobrutalist Rich Text Format Toolbar */}
                  <div className="flex flex-wrap items-center gap-1.5 p-2 bg-[#FAF8F5] border-t-2 border-x-2 border-[#1A1A1A] select-none">
                    <button
                      type="button"
                      onClick={() => insertTextAtCursor("**", "**")}
                      title="বোল্ড করুন (Bold)"
                      className="p-1.5 bg-white border border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-colors cursor-pointer flex items-center justify-center"
                    >
                      <Bold className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => insertTextAtCursor("*", "*")}
                      title="ইটালিক করুন (Italic)"
                      className="p-1.5 bg-white border border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-colors cursor-pointer flex items-center justify-center"
                    >
                      <Italic className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => insertTextAtCursor("### ")}
                      title="হেডার ৩ যোগ করুন (Heading)"
                      className="p-1.5 bg-white border border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-colors cursor-pointer flex items-center justify-center"
                    >
                      <Heading className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => insertTextAtCursor("- ")}
                      title="তালিকা যোগ করুন (List)"
                      className="p-1.5 bg-white border border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-colors cursor-pointer flex items-center justify-center"
                    >
                      <List className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => insertTextAtCursor("[শিরোনাম](", ")")}
                      title="লিংক যোগ করুন (Link)"
                      className="p-1.5 bg-white border border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-colors cursor-pointer flex items-center justify-center"
                    >
                      <Link className="w-4 h-4" />
                    </button>
                    
                    <span className="w-px h-5 bg-gray-300 mx-1"></span>

                    {/* Image Upload helper inside toolbar */}
                    <input
                      type="file"
                      ref={contentImageInputRef}
                      onChange={handleContentImageUpload}
                      accept="image/*"
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => contentImageInputRef.current?.click()}
                      title="গল্পের মাঝে অতিরিক্ত ছবি যোগ করুন (Insert Extra Image)"
                      className="px-2.5 py-1 text-xs bg-white border border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#D9383A] hover:text-white transition-colors cursor-pointer flex items-center gap-1.5 font-bold"
                    >
                      <ImageIcon className="w-3.5 h-3.5" />
                      <span>অতিরিক্ত ছবি আপলোড</span>
                    </button>
                    
                    {isCompressing && (
                      <span className="text-[10px] font-bold text-[#D9383A] animate-pulse ml-2">
                        ছবি প্রসেস হচ্ছে...
                      </span>
                    )}
                  </div>

                  <textarea
                    required
                    ref={textareaRef}
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    rows={12}
                    placeholder="বিস্তারিত গল্প প্যারাগ্রাফ আকারে লিখুন। 
নতুন হেডিং এর জন্য শুরুতে ### ব্যবহার করতে পারেন।
অতিরিক্ত ছবি যুক্ত করতে 'অতিরিক্ত ছবি আপলোড' বাটনে ক্লিক করুন।"
                    className="w-full bg-white border-2 border-[#1A1A1A] p-2.5 text-xs sm:text-sm font-semibold focus:outline-none focus:border-[#D9383A]"
                  />
                  <div className="mt-1 flex flex-wrap justify-between text-[9px] font-bold text-gray-400">
                    <span>* বোল্ড করতে টেক্সট সিলেক্ট করে Bold এ ক্লিক করুন</span>
                    <span>* ছবি আপলোড করলে লেখার মাঝে ছবির কোড নিজে থেকেই বসে যাবে</span>
                  </div>
                </div>

                <div className="md:col-span-2 bg-white border-2 border-gray-200 p-4">
                  <div className="flex justify-between items-center mb-3">
                    <div>
                      <label className="text-[10px] font-black uppercase text-gray-500 tracking-wider block">অতিরিক্ত ফটো গ্যালারি অ্যালবাম (Extra Photo Gallery)</label>
                      <span className="text-[9px] text-gray-400 font-bold">নিবন্ধের নিচে একটি দৃষ্টিনন্দন ইমেজ স্লাইডার/গ্যালারি হিসেবে প্রদর্শিত হবে</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const fileInput = document.createElement("input");
                        fileInput.type = "file";
                        fileInput.accept = "image/*";
                        fileInput.multiple = true;
                        fileInput.onchange = async (e) => {
                          const target = e.target as HTMLInputElement;
                          if (target.files) {
                            setIsCompressing(true);
                            const newImages: string[] = [];
                            for (let i = 0; i < target.files.length; i++) {
                              try {
                                const base64 = await compressImage(target.files[i]);
                                newImages.push(base64);
                              } catch (err) {
                                console.error(err);
                              }
                            }
                            setFormData(prev => ({
                              ...prev,
                              extraImages: [...prev.extraImages, ...newImages]
                            }));
                            setIsCompressing(false);
                          }
                        };
                        fileInput.click();
                      }}
                      className="px-3 py-1.5 bg-[#1A1A1A] text-white hover:bg-[#B38F4D] text-[10px] font-black uppercase flex items-center gap-1 cursor-pointer transition-all"
                    >
                      <Plus className="w-3.5 h-3.5" /> ছবি যোগ করুন
                    </button>
                  </div>

                  {formData.extraImages && formData.extraImages.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {formData.extraImages.map((img, idx) => (
                        <div key={idx} className="relative group border border-gray-200 bg-gray-50 aspect-video overflow-hidden">
                          <img
                            src={img}
                            alt=""
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              setFormData(prev => ({
                                ...prev,
                                extraImages: prev.extraImages.filter((_, i) => i !== idx)
                              }));
                            }}
                            className="absolute top-1 right-1 bg-red-600 hover:bg-red-700 text-white p-1 rounded-none border border-black shadow-[1px_1px_0px_0px_rgba(26,26,26,1)] transition-all cursor-pointer"
                            title="মুছে ফেলুন"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                          <span className="absolute bottom-1 left-1 bg-black/70 text-white text-[8px] font-mono px-1">
                            #{idx + 1}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[10px] font-bold text-gray-400 text-center py-4 border border-dashed border-gray-200">
                      কোনো অতিরিক্ত গ্যালারি ছবি আপলোড করা হয়নি।
                    </p>
                  )}
                </div>

                <div>
                  <label className="text-[10px] font-black uppercase text-gray-500 block mb-1">ট্যাগসমূহ (কমা দিয়ে আলাদা করুন)</label>
                  <input
                    type="text"
                    value={formData.tags}
                    onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                    placeholder="যেমন: পাবনা, ঐতিহ্য, নদী"
                    className="w-full bg-white border-2 border-gray-200 p-2.5 text-xs sm:text-sm font-bold focus:outline-none focus:border-[#1A1A1A]"
                  />
                </div>

                <div className="flex items-center gap-2 mt-4.5">
                  <input
                    type="checkbox"
                    id="featured"
                    checked={formData.featured}
                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                    className="w-4.5 h-4.5 accent-[#B38F4D]"
                  />
                  <label htmlFor="featured" className="text-xs font-black uppercase text-[#1A1A1A] cursor-pointer">
                    হোমপেজে স্পেশাল ফিচারড করুন (Featured Post)
                  </label>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#1A1A1A] hover:bg-[#B38F4D] text-white font-black uppercase py-3.5 mt-6 text-xs tracking-widest flex items-center justify-center gap-2 transition-all shadow-[4px_4px_0px_0px_#B38F4D]"
              >
                <Save className="w-4 h-4" /> গল্পটি সংরক্ষণ করুন (Save Article)
              </button>
            </form>
          ) : activeTab === "articles" ? (
            // 📰 TAB 1: Curated Articles View
            <div className="flex-1 flex flex-col overflow-hidden">
              <div className="p-4 bg-gray-50 border-b border-gray-100 flex justify-between items-center flex-shrink-0">
                <span className="text-xs font-bold text-gray-500 font-sans">
                  মোট গল্প সংখ্যা: {articles.length} টি
                </span>
                <button
                  onClick={handleOpenAdd}
                  className="bg-[#1A1A1A] hover:bg-[#B38F4D] text-white font-black text-[11px] uppercase py-2 px-4 flex items-center gap-1.5 transition-all shadow-[2px_2px_0px_0px_rgba(26,26,26,1)] cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> নতুন গল্প লিখুন
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FCFAF7]">
                {articles.map((article) => (
                  <div
                    key={article.id}
                    className="bg-white border-2 border-gray-200 p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-[#1A1A1A] transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,0.05)]"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-14 h-12 bg-gray-100 border border-gray-300 flex-shrink-0">
                        <img src={article.image} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[9px] font-black text-amber-700 bg-amber-50 px-1.5 py-0.5 uppercase border border-amber-200">
                            {article.category}
                          </span>
                          {article.featured && (
                            <span className="text-[9px] font-black text-red-700 bg-red-50 px-1.5 py-0.5 uppercase border border-red-200">
                              ★ Featured
                            </span>
                          )}
                        </div>
                        <h4 className="font-heading text-xs sm:text-sm font-black text-[#1A1A1A] leading-snug mt-1 max-w-lg">
                          {article.title}
                        </h4>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-auto">
                      <button
                        onClick={() => handleOpenEdit(article)}
                        className="p-2 text-[#B38F4D] hover:bg-[#B38F4D]/10 border border-gray-200 rounded-none transition-colors cursor-pointer"
                        title="এডিট"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(article.id)}
                        className="p-2 text-red-600 hover:bg-red-50 border border-gray-200 rounded-none transition-colors cursor-pointer"
                        title="ডিলিট"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : activeTab === "ticker" ? (
            // 📢 TAB 2: Dynamic Breaking News Editor
            <div className="flex-1 flex flex-col md:flex-row overflow-hidden bg-[#FCFAF7]">
              {/* Left Column: Form to Add/Edit Ticker */}
              <div className="w-full md:w-80 p-5 border-b md:border-b-0 md:border-r border-gray-200 bg-white flex flex-col">
                <h4 className="text-xs font-black uppercase text-[#1A1A1A] tracking-wider mb-4 pb-2 border-b-2 border-[#1A1A1A] flex items-center gap-1.5">
                  <Megaphone className="w-4 h-4 text-[#B38F4D]" />
                  {editingTicker ? "ব্রেকিং নিউজ এডিট" : "নতুন ব্রেকিং নিউজ যুক্ত করুন"}
                </h4>

                <form onSubmit={handleTickerSubmit} className="space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div>
                      <label className="text-[10px] font-black uppercase text-gray-500 block mb-1">
                        নিউজ কন্টেন্ট (বাংলায়)
                      </label>
                      <textarea
                        required
                        value={tickerText}
                        onChange={(e) => setTickerText(e.target.value)}
                        placeholder="পাবনায় ঐতিহাসিক লালন মেলার আয়োজন সম্পন্ন..."
                        rows={5}
                        className="w-full bg-[#FAF8F5] border-2 border-gray-200 p-2.5 text-xs font-bold focus:outline-none focus:border-[#1A1A1A] focus:bg-white resize-none"
                      />
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="tickerIsImportant"
                        checked={tickerIsImportant}
                        onChange={(e) => setTickerIsImportant(e.target.checked)}
                        className="w-4.5 h-4.5 accent-red-600"
                      />
                      <label htmlFor="tickerIsImportant" className="text-xs font-black text-red-600 cursor-pointer">
                        বিশেষভাবে চিহ্নিত করুন (Important / Red Bold)
                      </label>
                    </div>
                  </div>

                  <div className="pt-4 space-y-2">
                    <button
                      type="submit"
                      className="w-full bg-[#1A1A1A] hover:bg-[#B38F4D] text-white font-black uppercase py-2.5 text-xs tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-[2px_2px_0px_0px_#B38F4D] cursor-pointer"
                    >
                      <Save className="w-4 h-4" /> 
                      {editingTicker ? "আপডেট করুন" : "যুক্ত করুন"}
                    </button>
                    {editingTicker && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingTicker(null);
                          setTickerText("");
                          setTickerIsImportant(false);
                        }}
                        className="w-full bg-white border border-gray-300 text-gray-600 hover:text-[#1A1A1A] hover:bg-gray-50 font-bold py-2 text-xs transition-colors cursor-pointer"
                      >
                        বাতিল করুন
                      </button>
                    )}
                  </div>
                </form>
              </div>

              {/* Right Column: Scrollable List of News */}
              <div className="flex-1 flex flex-col overflow-hidden">
                <div className="p-3 bg-gray-50 border-b border-gray-100 flex justify-between items-center flex-shrink-0 text-[11px] font-bold text-gray-500">
                  <span>চলতি ব্রেকিং নিউজের তালিকা</span>
                  <span>মোট: {tickerItems.length} টি</span>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
                  {tickerItems.length === 0 ? (
                    <div className="text-center py-12 text-xs text-gray-400 font-bold">
                      বর্তমানে কোনো ব্রেকিং নিউজ নেই।
                    </div>
                  ) : (
                    tickerItems.map((item) => (
                      <div 
                        key={item.id}
                        className={`p-3 bg-white border-2 flex justify-between items-center gap-4 transition-all ${
                          item.isImportant ? "border-red-400 bg-red-50/20" : "border-gray-200 hover:border-gray-400"
                        }`}
                      >
                        <div className="flex items-start gap-2 flex-1 min-w-0">
                          {item.isImportant && (
                            <span className="text-red-600 mt-0.5 flex-shrink-0">
                              <AlertCircle className="w-3.5 h-3.5" />
                            </span>
                          )}
                          <p className={`text-xs font-bold leading-relaxed ${item.isImportant ? "text-red-700 font-black" : "text-gray-800"}`}>
                            {item.text}
                          </p>
                        </div>

                        <div className="flex items-center gap-1.5 flex-shrink-0">
                          <button
                            onClick={() => handleEditTicker(item)}
                            className="p-1.5 text-[#B38F4D] hover:bg-[#B38F4D]/5 border border-gray-100 hover:border-gray-300 cursor-pointer"
                            title="এডিট"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteTicker(item.id)}
                            className="p-1.5 text-red-600 hover:bg-red-50 border border-gray-100 hover:border-gray-300 cursor-pointer"
                            title="মুছে ফেলুন"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          ) : activeTab === "submissions" ? (
            // 👥 TAB 3: Viewer Submissions Approvals View
            <div className="flex-1 flex flex-col overflow-hidden bg-[#FCFAF7]">
              <div className="p-4 bg-gray-50 border-b border-gray-100 flex justify-between items-center flex-shrink-0">
                <span className="text-xs font-bold text-gray-500 font-sans">
                  পাঠকদের পাঠানো মোট লেখা: {submissions.length} টি
                </span>
                <span className="text-[10px] font-black uppercase text-amber-700 bg-amber-50 px-2 py-1 border border-amber-200">
                  অপেক্ষমান: {submissions.filter(s => !s.approved).length} টি
                </span>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {submissions.length === 0 ? (
                  <div className="text-center py-20 text-xs text-gray-400 font-bold bg-white border border-dashed border-gray-300 p-8">
                    পাঠকদের পাঠানো কোনো লেখা পাওয়া যায়নি।
                  </div>
                ) : (
                  submissions.map((sub) => (
                    <div 
                      key={sub.id}
                      className={`bg-white border-3 p-4 sm:p-5 shadow-[3px_3px_0px_0px_rgba(26,26,26,1)] flex flex-col justify-between gap-4 transition-all ${
                        sub.approved ? "border-[#1A1A1A]" : "border-amber-400 bg-amber-50/5"
                      }`}
                    >
                      <div>
                        <div className="flex justify-between items-start gap-4 mb-2 flex-wrap sm:flex-nowrap">
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-[9px] font-black text-blue-700 bg-blue-50 px-1.5 py-0.5 border border-blue-200 uppercase">
                                {sub.category || "পাঠকের কলাম"}
                              </span>
                              {sub.approved ? (
                                <span className="text-[9px] font-black text-green-700 bg-green-50 px-1.5 py-0.5 border border-green-200 uppercase flex items-center gap-1">
                                  <Check className="w-3 h-3" /> লাইভ / প্রকাশিত
                                </span>
                              ) : (
                                <span className="text-[9px] font-black text-amber-700 bg-amber-50 px-1.5 py-0.5 border border-amber-200 uppercase animate-pulse">
                                  ● অনুমোদন অপেক্ষমান
                                </span>
                              )}
                            </div>
                            <h4 className="font-heading text-sm sm:text-base font-black text-[#1A1A1A] leading-snug mt-1.5">
                              {sub.title}
                            </h4>
                          </div>

                          <span className="text-[10px] font-mono font-bold text-gray-400 flex items-center gap-1 flex-shrink-0">
                            <Clock className="w-3.5 h-3.5 text-gray-400" />
                            {sub.date}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-gray-500 font-bold mb-3.5 bg-[#FAF8F5] p-2.5 border border-gray-200">
                          <div>
                            লেখক / প্রেরক: <span className="text-[#1A1A1A] font-black">{sub.author}</span>
                          </div>
                          {sub.mobile && (
                            <div className="flex items-center gap-1 text-[#B38F4D]">
                              <Phone className="w-3.5 h-3.5" />
                              মোবাইল: <span className="text-[#1A1A1A] font-black">{sub.mobile}</span>
                            </div>
                          )}
                          {sub.email && (
                            <div className="flex items-center gap-1 text-[#B38F4D]">
                              <Mail className="w-3.5 h-3.5" />
                              ইমেইল: <span className="text-[#1A1A1A] font-black">{sub.email}</span>
                            </div>
                          )}
                        </div>

                        <div className="bg-[#FAF8F5] border border-gray-200 p-3 text-xs leading-relaxed max-h-36 overflow-y-auto whitespace-pre-line font-medium text-gray-700">
                          {sub.content}
                        </div>

                        {sub.image && (
                          <div className="mt-3">
                            <span className="text-[9px] font-black uppercase text-gray-400 block mb-1">সংযুক্ত ছবি (Attached Image):</span>
                            <div className="w-32 h-24 overflow-hidden border border-[#1A1A1A] shadow-[2px_2px_0px_0px_#1A1A1A] bg-gray-50">
                              <img 
                                src={sub.image} 
                                alt="Submission Attachment" 
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="flex justify-end gap-2 border-t border-gray-100 pt-3">
                        {sub.approved ? (
                          <button
                            onClick={() => handleUnapproveSubmission(sub)}
                            className="bg-white hover:bg-gray-50 text-gray-600 font-bold text-[11px] py-2 px-3 border border-gray-300 transition-all cursor-pointer"
                          >
                            প্রকাশনা বন্ধ করুন (Unapprove)
                          </button>
                        ) : (
                          <button
                            onClick={() => handleApproveSubmission(sub)}
                            className="bg-[#10B981] hover:bg-[#059669] text-white font-black text-[11px] py-2 px-4.5 border-2 border-[#1A1A1A] shadow-[2px_2px_0px_0px_#1A1A1A] transition-all cursor-pointer flex items-center gap-1"
                          >
                            <Check className="w-3.5 h-3.5" /> অনুমোদন ও প্রকাশ করুন (Approve)
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteSubmission(sub.id)}
                          className="bg-red-50 hover:bg-red-100 text-red-600 font-bold text-[11px] py-2 px-3.5 border border-red-200 transition-colors cursor-pointer"
                        >
                          ডিলিট/বাতিল করুন
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          ) : (
            // ⚙️ TAB 4: Site Settings Editor (Dynamic Facebook, Email, etc.)
            <div className="flex-1 flex flex-col overflow-hidden bg-[#FCFAF7]">
              <div className="p-4 bg-gray-50 border-b border-gray-100 flex justify-between items-center flex-shrink-0">
                <span className="text-xs font-bold text-gray-500 font-sans">
                  পোর্টাল সোশ্যাল লিংক ও যোগাযোগ সেটিংস
                </span>
                <span className="text-[10px] font-black uppercase text-blue-700 bg-blue-50 px-2 py-1 border border-blue-200">
                  রিয়েল-টাইম ডাটাবেজ বাইন্ডিং
                </span>
              </div>

              <div className="flex-1 overflow-y-auto p-6 sm:p-8">
                <form 
                  onSubmit={async (e) => {
                    e.preventDefault();
                    try {
                      await saveSiteSettings({
                        id: "global",
                        facebookPageUrl: settingsForm.facebookPageUrl.trim(),
                        facebookGroupUrl: settingsForm.facebookGroupUrl.trim(),
                        instagramUrl: settingsForm.instagramUrl.trim(),
                        youtubeUrl: settingsForm.youtubeUrl.trim(),
                        contactEmail: settingsForm.contactEmail.trim(),
                        headerSliderImages: settingsForm.headerSliderImages
                      });
                      showToast("সফলভাবে পোর্টাল সেটিংস আপডেট করা হয়েছে! ✓");
                    } catch (err) {
                      console.error("Error saving site settings: ", err);
                      alert("পোর্টাল সেটিংস আপডেট করতে ব্যর্থ হয়েছে।");
                    }
                  }} 
                  className="max-w-2xl bg-white border-3 border-[#1A1A1A] p-6 space-y-5 shadow-[4px_4px_0px_0px_rgba(26,26,26,1)]"
                >
                  <h4 className="font-heading text-sm sm:text-base font-black text-[#1A1A1A] border-b pb-2 flex items-center gap-1.5">
                    <Settings className="w-4.5 h-4.5 text-[#B38F4D]" />
                    সোশ্যাল লিংক ও যোগাযোগের তথ্য পরিবর্তন
                  </h4>

                  <div className="space-y-4">
                    <div>
                      <label className="text-[10px] font-black uppercase tracking-wider text-gray-500 block mb-1">ফেসবুক পেজ লিংক (Facebook Page URL)</label>
                      <input
                        type="url"
                        required
                        value={settingsForm.facebookPageUrl}
                        onChange={(e) => setSettingsForm({ ...settingsForm, facebookPageUrl: e.target.value })}
                        placeholder="যেমন: https://www.facebook.com/DiscoverPabna"
                        className="w-full bg-[#FAF8F5] border-2 border-gray-200 p-2.5 text-xs sm:text-sm font-bold focus:outline-none focus:border-[#1A1A1A] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-black uppercase tracking-wider text-gray-500 block mb-1">ফেসবুক গ্রুপ লিংক (Facebook Group URL)</label>
                      <input
                        type="url"
                        required
                        value={settingsForm.facebookGroupUrl}
                        onChange={(e) => setSettingsForm({ ...settingsForm, facebookGroupUrl: e.target.value })}
                        placeholder="যেমন: https://www.facebook.com/groups/discoverpabna"
                        className="w-full bg-[#FAF8F5] border-2 border-gray-200 p-2.5 text-xs sm:text-sm font-bold focus:outline-none focus:border-[#1A1A1A] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-black uppercase tracking-wider text-gray-500 block mb-1">ইনস্টাগ্রাম লিংক (Instagram URL) - ঐচ্ছিক</label>
                      <input
                        type="url"
                        value={settingsForm.instagramUrl}
                        onChange={(e) => setSettingsForm({ ...settingsForm, instagramUrl: e.target.value })}
                        placeholder="যেমন: https://www.instagram.com/discoverpabna"
                        className="w-full bg-[#FAF8F5] border-2 border-gray-200 p-2.5 text-xs sm:text-sm font-bold focus:outline-none focus:border-[#1A1A1A] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-black uppercase tracking-wider text-gray-500 block mb-1">ইউটিউব চ্যানেল লিংক (YouTube Channel URL) - ঐচ্ছিক</label>
                      <input
                        type="url"
                        value={settingsForm.youtubeUrl}
                        onChange={(e) => setSettingsForm({ ...settingsForm, youtubeUrl: e.target.value })}
                        placeholder="যেমন: https://youtube.com/@DiscoverPabna"
                        className="w-full bg-[#FAF8F5] border-2 border-gray-200 p-2.5 text-xs sm:text-sm font-bold focus:outline-none focus:border-[#1A1A1A] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-black uppercase tracking-wider text-gray-500 block mb-1">যোগাযোগের ইমেইল (Contact Email)</label>
                      <input
                        type="email"
                        required
                        value={settingsForm.contactEmail}
                        onChange={(e) => setSettingsForm({ ...settingsForm, contactEmail: e.target.value })}
                        placeholder="যেমন: rafiulitaly125@gmail.com"
                        className="w-full bg-[#FAF8F5] border-2 border-gray-200 p-2.5 text-xs sm:text-sm font-bold focus:outline-none focus:border-[#1A1A1A] focus:bg-white"
                      />
                    </div>

                    {/* Header Banner Slider Images Management */}
                    <div className="border-t-2 border-dashed border-gray-200 pt-6 mt-6">
                      <label className="text-xs font-black uppercase tracking-wider text-[#1A1A1A] block mb-2 flex items-center gap-1.5">
                        <Upload className="w-4 h-4 text-[#B38F4D]" />
                        হেডার ব্যানার স্লাইডার ছবিসমূহ (Header Slider Images)
                      </label>
                      <p className="text-[11px] text-gray-500 font-bold mb-4">
                        হেডারের ডান পাশে (আগের ঘড়ির জায়গায়) এই ছবিগুলো স্লাইড আকারে প্রদর্শিত হবে। আপনি একাধিক ছবি আপলোড বা যুক্ত করতে পারেন।
                      </p>

                      {/* Image Source Toggle inside settings */}
                      <div className="flex gap-4 mb-4">
                        <button
                          type="button"
                          onClick={() => setSliderInputMode("upload")}
                          className={`flex-1 py-1.5 text-[11px] font-black uppercase border-2 border-[#1A1A1A] transition-colors ${
                            sliderInputMode === "upload"
                              ? "bg-[#1A1A1A] text-white shadow-[2px_2px_0px_0px_#B38F4D]"
                              : "bg-white text-[#1A1A1A] hover:bg-gray-50"
                          }`}
                        >
                          ডিভাইস থেকে আপলোড
                        </button>
                        <button
                          type="button"
                          onClick={() => setSliderInputMode("url")}
                          className={`flex-1 py-1.5 text-[11px] font-black uppercase border-2 border-[#1A1A1A] transition-colors ${
                            sliderInputMode === "url"
                              ? "bg-[#1A1A1A] text-white shadow-[2px_2px_0px_0px_#B38F4D]"
                              : "bg-white text-[#1A1A1A] hover:bg-gray-50"
                          }`}
                        >
                          ইন্টারনেট লিংক (URL)
                        </button>
                      </div>

                      {/* Upload / URL Input Interface */}
                      {sliderInputMode === "upload" ? (
                        <div className="border-2 border-dashed border-[#1A1A1A] bg-[#FAF8F5] p-4 text-center mb-4 cursor-pointer relative hover:bg-amber-50/20 transition-all">
                          <input
                            type="file"
                            accept="image/*"
                            id="slider-file-input"
                            className="hidden"
                            onChange={async (e) => {
                              if (e.target.files && e.target.files[0]) {
                                const file = e.target.files[0];
                                try {
                                  const compressedBase64 = await compressImage(file);
                                  setSettingsForm(prev => ({
                                    ...prev,
                                    headerSliderImages: [...(prev.headerSliderImages || []), compressedBase64]
                                  }));
                                } catch (err) {
                                  console.error("Compression error: ", err);
                                  alert("ছবিটি লোড করতে সমস্যা হয়েছে।");
                                }
                              }
                            }}
                          />
                          <label htmlFor="slider-file-input" className="cursor-pointer block">
                            <Upload className="w-6 h-6 text-gray-400 mx-auto mb-1.5" />
                            <span className="text-xs font-black text-[#1A1A1A] underline">ডিভাইস থেকে ছবি নির্বাচন করুন</span>
                            <span className="text-[10px] text-gray-500 font-bold block mt-1">কম্প্রেসড জেপিজি/পিএনজি</span>
                          </label>
                        </div>
                      ) : (
                        <div className="flex gap-2 mb-4">
                          <input
                            type="url"
                            placeholder="যেমন: https://images.unsplash.com/photo-..."
                            value={sliderUrlInput}
                            onChange={(e) => setSliderUrlInput(e.target.value)}
                            className="flex-1 bg-[#FAF8F5] border-2 border-gray-200 p-2 text-xs font-bold focus:outline-none focus:border-[#1A1A1A]"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              if (sliderUrlInput.trim()) {
                                setSettingsForm(prev => ({
                                  ...prev,
                                  headerSliderImages: [...(prev.headerSliderImages || []), sliderUrlInput.trim()]
                                }));
                                setSliderUrlInput("");
                              }
                            }}
                            className="bg-[#1A1A1A] hover:bg-[#B38F4D] text-white px-4 py-2 text-xs font-black uppercase transition-colors border-2 border-[#1A1A1A]"
                          >
                            যুক্ত করুন
                          </button>
                        </div>
                      )}

                      {/* Current Images Thumbnails List */}
                      <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                        {settingsForm.headerSliderImages && settingsForm.headerSliderImages.length > 0 ? (
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                            {settingsForm.headerSliderImages.map((imgUrl, index) => (
                              <div key={index} className="relative border-2 border-[#1A1A1A] h-20 sm:h-24 bg-gray-100 overflow-hidden group">
                                <img
                                  src={imgUrl}
                                  alt={`Slider image ${index + 1}`}
                                  className="w-full h-full object-cover"
                                  referrerPolicy="no-referrer"
                                />
                                <div className="absolute top-1 right-1">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const updatedList = settingsForm.headerSliderImages.filter((_, idx) => idx !== index);
                                      setSettingsForm(prev => ({
                                        ...prev,
                                        headerSliderImages: updatedList
                                      }));
                                    }}
                                    className="p-1 bg-[#D9383A] text-white hover:bg-red-700 border border-[#1A1A1A] transition-colors cursor-pointer"
                                    title="মুছে ফেলুন"
                                  >
                                    <Trash2 className="w-3 h-3" />
                                  </button>
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 bg-[#1A1A1A]/70 text-white text-[9px] font-mono py-0.5 text-center">
                                  স্লাইড {index + 1}
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="border-2 border-dashed border-gray-200 p-6 text-center text-xs text-gray-500 font-bold bg-white">
                            কোনো স্লাইডার ছবি নেই। অনুগ্রহ করে উপরে থেকে ছবি যুক্ত করুন।
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#1A1A1A] hover:bg-[#B38F4D] text-white font-black uppercase py-3 text-xs tracking-widest transition-all shadow-[3px_3px_0px_0px_#B38F4D] cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <Save className="w-4 h-4" /> সেটিংস সংরক্ষণ করুন ➔
                  </button>
                </form>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}
