import { useState } from "react";
import { 
  Phone, 
  Shield, 
  Activity, 
  Flame, 
  Zap, 
  Heart, 
  Search, 
  Copy, 
  Check, 
  AlertTriangle,
  ExternalLink
} from "lucide-react";
import { EMERGENCY_CONTACTS, EmergencyContact } from "../data/emergencyContacts";
import { toBanglaDigits } from "./Header";

export default function EmergencyServices() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = [
    { id: "all", label: "সব সেবা", icon: Phone, color: "bg-gray-100 text-gray-800 border-gray-300 hover:bg-gray-200" },
    { id: "national", label: "জাতীয় হেল্পলাইন", icon: Shield, color: "bg-red-50 text-red-700 border-red-300 hover:bg-red-100" },
    { id: "hospital", label: "হাসপাতাল ও চিকিৎসাসেবা", icon: Activity, color: "bg-emerald-50 text-emerald-700 border-emerald-300 hover:bg-emerald-100" },
    { id: "police", label: "পুলিশ ও আইন শৃঙ্খলা", icon: Shield, color: "bg-blue-50 text-blue-700 border-blue-300 hover:bg-blue-100" },
    { id: "fire", label: "ফায়ার সার্ভিস", icon: Flame, color: "bg-amber-50 text-amber-700 border-amber-300 hover:bg-amber-100" },
    { id: "utility", label: "বিদ্যুৎ ও ইউটিলিটি", icon: Zap, color: "bg-yellow-50 text-yellow-700 border-yellow-300 hover:bg-yellow-100" },
    { id: "blood", label: "রক্তদান ও সাহায্যকারী", icon: Heart, color: "bg-pink-50 text-pink-700 border-pink-300 hover:bg-pink-100" },
  ];

  const handleCopy = (id: string, number: string) => {
    navigator.clipboard.writeText(number);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredContacts = EMERGENCY_CONTACTS.filter((contact) => {
    const matchesSearch = 
      contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.number.includes(searchQuery) ||
      contact.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === "all" || contact.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "national": return <Shield className="w-4 h-4 text-red-600" />;
      case "hospital": return <Activity className="w-4 h-4 text-emerald-600" />;
      case "police": return <Shield className="w-4 h-4 text-blue-600" />;
      case "fire": return <Flame className="w-4 h-4 text-amber-600" />;
      case "utility": return <Zap className="w-4 h-4 text-yellow-600" />;
      case "blood": return <Heart className="w-4 h-4 text-pink-600" />;
      default: return <Phone className="w-4 h-4 text-gray-600" />;
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case "national": return "জাতীয় হেল্পলাইন";
      case "hospital": return "হাসপাতাল ও স্বাস্থ্যসেবা";
      case "police": return "পুলিশ ও প্রশাসন";
      case "fire": return "ফায়ার সার্ভিস";
      case "utility": return "বিদ্যুৎ ও ইউটিলিটি";
      case "blood": return "রক্তদান সেবা";
      default: return "অন্যান্য";
    }
  };

  return (
    <div className="w-full flex flex-col gap-6">
      {/* Header Panel */}
      <div className="w-full bg-white border-3 border-[#1A1A1A] p-6 sm:p-8 shadow-[5px_5px_0px_0px_rgba(26,26,26,1)] text-left relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/10 rounded-full blur-2xl transform translate-x-8 -translate-y-8" />
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative z-10">
          <div>
            <span className="bg-[#D9383A] text-white text-[10px] sm:text-xs font-black uppercase px-2.5 py-1 tracking-wider border border-[#1A1A1A] inline-block mb-3 shadow-[1px_1px_0px_0px_rgba(26,26,26,1)]">
              জরুরি যোগাযোগ ও হটলাইনস
            </span>
            <h2 className="font-heading text-xl sm:text-2xl font-black text-[#1A1A1A] flex items-center gap-2">
              <Phone className="w-6 h-6 text-[#D9383A]" />
              পাবনা জেলার ইমার্জেন্সি সেবাসমূহ
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 font-medium mt-1.5 leading-relaxed max-w-2xl">
              পাবনা জেলা ও জাতীয় পর্যায়ের জরুরি সরকারি-বেসরকারি সেবা, পুলিশ, ফায়ার স্টেশন, হাসপাতাল ও পল্লী বিদ্যুৎ সমিতির সরাসরি ফোন নম্বর ও যোগাযোগের ঠিকানা নিচে দেওয়া হলো।
            </p>
          </div>
          <div className="flex items-center gap-2 bg-amber-50 border-2 border-dashed border-amber-300 p-3 max-w-sm rounded-none">
            <AlertTriangle className="w-8 h-8 text-[#B38F4D] flex-shrink-0" />
            <p className="text-[10px] leading-relaxed text-amber-900 font-medium">
              জরুরি নম্বরগুলো পরিবর্তনশীল হতে পারে। যেকোনো সমস্যা বা অভিযোগ জানাতে সরাসরি সংশ্লিষ্ট নম্বরে ডায়াল করুন।
            </p>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="w-full bg-white border-3 border-[#1A1A1A] p-5 shadow-[4px_4px_0px_0px_rgba(26,26,26,1)] flex flex-col gap-4">
        {/* Search */}
        <div className="relative w-full">
          <input
            type="text"
            placeholder="হাসপাতাল, ফায়ার স্টেশন, পুলিশ থানা বা ইউটিলিটি সার্ভিস খুঁজুন..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#FAF8F5] border-2 border-[#1A1A1A] px-4 py-3 pl-11 text-xs sm:text-sm font-bold placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#B38F4D]"
          />
          <Search className="w-5 h-5 text-[#1A1A1A] absolute left-4 top-3.5" />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-4 top-3 text-xs text-gray-400 hover:text-[#1A1A1A] font-black cursor-pointer bg-gray-100 px-2 py-1"
            >
              মুছে ফেলুন
            </button>
          )}
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 border-t border-dashed border-gray-200 pt-3">
          {categories.map((cat) => {
            const IconComponent = cat.icon;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 text-[11px] sm:text-xs font-black border-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                  isSelected
                    ? "bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-[2px_2px_0px_0px_rgba(179,143,77,1)]"
                    : "bg-white border-gray-200 text-gray-700 hover:border-[#1A1A1A] hover:text-[#1A1A1A]"
                }`}
              >
                <IconComponent className="w-3.5 h-3.5" />
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid of contacts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredContacts.length > 0 ? (
          filteredContacts.map((contact) => (
            <div 
              key={contact.id}
              className="bg-white border-3 border-[#1A1A1A] p-5 shadow-[4px_4px_0px_0px_rgba(26,26,26,1)] hover:shadow-[6px_6px_0px_0px_rgba(26,26,26,1)] hover:translate-y-[-1px] transition-all flex flex-col justify-between text-left relative"
            >
              <div className="mb-4">
                {/* Category Badge */}
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-1 text-[10px] font-black bg-gray-100 text-gray-700 px-2.5 py-0.5 border border-gray-300">
                    {getCategoryIcon(contact.category)}
                    {getCategoryLabel(contact.category)}
                  </span>
                  
                  <span className="text-[10px] font-mono text-gray-400 font-bold">
                    PABNA-EMERGENCY
                  </span>
                </div>

                <h3 className="font-heading text-base sm:text-lg font-black text-[#1A1A1A] leading-tight">
                  {contact.name}
                </h3>
                <p className="text-xs text-gray-500 font-medium mt-1 font-sans leading-relaxed">
                  {contact.description}
                </p>
              </div>

              {/* Contact Actions Area */}
              <div className="bg-[#FAF8F5] border-2 border-[#1A1A1A] p-3 flex items-center justify-between gap-3 mt-auto">
                <div className="flex flex-col">
                  <span className="text-[9px] uppercase font-black text-gray-400 tracking-wider">সরাসরি কল নম্বর</span>
                  <span className="font-mono text-base sm:text-lg font-black text-[#D9383A] tracking-wide">
                    {toBanglaDigits(contact.number)}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {/* Copy Button */}
                  <button
                    onClick={() => handleCopy(contact.id, contact.number)}
                    className="p-2 border-2 border-[#1A1A1A] bg-white text-[#1A1A1A] hover:bg-gray-100 active:scale-95 transition-all cursor-pointer shadow-[1px_1px_0px_0px_rgba(26,26,26,1)]"
                    title="নম্বরটি কপি করুন"
                  >
                    {copiedId === contact.id ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>

                  {/* Call Dial Button */}
                  <a
                    href={`tel:${contact.number}`}
                    className="flex items-center gap-1.5 px-3 py-2 border-2 border-[#1A1A1A] bg-[#D9383A] text-white hover:bg-[#1A1A1A] transition-all font-black text-xs cursor-pointer shadow-[1px_1px_0px_0px_rgba(26,26,26,1)] active:scale-95 whitespace-nowrap"
                  >
                    <Phone className="w-3.5 h-3.5" /> কল করুন
                  </a>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-1 md:col-span-2 text-center py-20 bg-white border-3 border-[#1A1A1A] shadow-[4px_4px_0px_0px_rgba(26,26,26,1)]">
            <Phone className="w-12 h-12 text-gray-300 mx-auto mb-2" />
            <p className="font-heading text-base font-bold text-[#1A1A1A]">দুঃখিত, কোনো জরুরি নম্বর পাওয়া যায়নি।</p>
            <p className="text-xs text-gray-400 mt-1 font-sans">
              অন্য কোনো কিওয়ার্ড লিখে সার্চ করার চেষ্টা করুন।
            </p>
          </div>
        )}
      </div>

      {/* Useful Government Call Centers */}
      <div className="w-full bg-[#FAF8F5] border-3 border-[#1A1A1A] p-6 shadow-[4px_4px_0px_0px_rgba(26,26,26,1)] text-left">
        <h4 className="font-heading text-sm sm:text-base font-black text-[#1A1A1A] mb-3 flex items-center gap-1.5">
          ℹ️ জরুরি অবস্থার বাইরে কিছু গুরুত্বপূর্ণ জাতীয় তথ্য পোর্টালে যুক্ত হোন:
        </h4>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed text-gray-700 font-sans">
          <li className="flex items-start gap-2 bg-white p-2.5 border border-gray-200">
            <span className="font-black text-[#B38F4D] mr-1">১.</span> 
            <div>
              <strong className="text-[#1A1A1A]">জাতীয় তথ্য বাতায়ন (পাবনা জেলা):</strong> 
              <p className="text-[10px] text-gray-400">জেলা প্রশাসনের যাবতীয় তথ্য ও ই-সেবার মূল হাব।</p>
              <a href="http://www.pabna.gov.bd" target="_blank" rel="noreferrer" className="text-amber-800 hover:underline inline-flex items-center gap-0.5 mt-0.5 font-bold">www.pabna.gov.bd <ExternalLink className="w-2.5 h-2.5" /></a>
            </div>
          </li>
          <li className="flex items-start gap-2 bg-white p-2.5 border border-gray-200">
            <span className="font-black text-[#B38F4D] mr-1">২.</span> 
            <div>
              <strong className="text-[#1A1A1A]">বাংলাদেশ পুলিশ (পাবনা জেলা):</strong> 
              <p className="text-[10px] text-gray-400">আইনশৃঙ্খলা পরিস্থিতি বা জিডি ট্র্যাকিং তথ্য সেবা।</p>
              <a href="https://pabna.police.gov.bd" target="_blank" rel="noreferrer" className="text-amber-800 hover:underline inline-flex items-center gap-0.5 mt-0.5 font-bold">pabna.police.gov.bd <ExternalLink className="w-2.5 h-2.5" /></a>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}
