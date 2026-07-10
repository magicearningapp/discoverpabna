export interface EmergencyContact {
  id: string;
  name: string;
  number: string;
  description: string;
  category: "national" | "police" | "fire" | "hospital" | "utility" | "blood";
  icon?: string;
}

export const EMERGENCY_CONTACTS: EmergencyContact[] = [
  // National Helplines
  {
    id: "nat-1",
    name: "জাতীয় জরুরি সেবা (৯৯৯)",
    number: "999",
    description: "পুলিশ, ফায়ার সার্ভিস ও অ্যাম্বুলেন্স সেবার জন্য বিনামূল্যে কল করুন",
    category: "national"
  },
  {
    id: "nat-2",
    name: "সরকারি তথ্য ও সেবা (৩৩৩)",
    number: "333",
    description: "সরকারি তথ্য, সামাজিক সমস্যা ও অভিযোগ জানাতে ডায়াল করুন",
    category: "national"
  },
  {
    id: "nat-3",
    name: "নারী ও শিশু নির্যাতন প্রতিরোধ সেল (১০৯)",
    number: "109",
    description: "নারী ও শিশু নির্যাতন প্রতিরোধে টোল-ফ্রি জাতীয় হেল্পলাইন",
    category: "national"
  },
  {
    id: "nat-4",
    name: "শিশু সহায়তা ও সুরক্ষা (১০৯৮)",
    number: "1098",
    description: "যেকোনো শিশুর বিপদে টোল-ফ্রি শিশু সহায়তা হেল্পলাইন",
    category: "national"
  },
  {
    id: "nat-5",
    name: "জাতীয় আইনি সহায়তা (১৬৪৩০)",
    number: "16430",
    description: "বিনামূল্যে আইনি পরামর্শ ও সহায়তা পেতে সরকারি কল সেন্টার",
    category: "national"
  },
  {
    id: "nat-6",
    name: "দুদক দুর্নীতি প্রতিরোধ হটলাইন (১০৬)",
    number: "106",
    description: "দুর্নীতি ও ঘুষ সংক্রান্ত অভিযোগ সরাসরি নথিভুক্ত করতে",
    category: "national"
  },

  // Hospital & Health
  {
    id: "hosp-1",
    name: "পাবনা জেনারেল হাসপাতাল",
    number: "0731-66022",
    description: "পাবনা সদর হাসপাতাল রোড, জরুরি বিভাগ ও ভর্তি সংক্রান্ত সেবা",
    category: "hospital"
  },
  {
    id: "hosp-2",
    name: "পাবনা মানসিক হাসপাতাল (হেল্পলাইন)",
    number: "0731-65103",
    description: "হেমায়েতপুর, পাবনা - দেশের একমাত্র বিশেষায়িত মানসিক চিকিৎসা কেন্দ্র",
    category: "hospital"
  },
  {
    id: "hosp-3",
    name: "সিভিল সার্জন কার্যালয়, পাবনা",
    number: "01711-223344",
    description: "পাবনা জেলার সরকারি স্বাস্থ্য সমন্বয়কারী ও নিয়ন্ত্রণ কক্ষ",
    category: "hospital"
  },
  {
    id: "hosp-4",
    name: "ঈশ্বরদী উপজেলা স্বাস্থ্য কমপ্লেক্স",
    number: "01712-334455",
    description: "ঈশ্বরদী জংশন সংলগ্ন সরকারি উপজেলা হাসপাতাল",
    category: "hospital"
  },
  {
    id: "hosp-5",
    name: "সুজানগর উপজেলা স্বাস্থ্য কমপ্লেক্স",
    number: "01713-445566",
    description: "সুজানগর উপজেলা সদরের জরুরি স্বাস্থ্যসেবা ও অ্যাম্বুলেন্স",
    category: "hospital"
  },
  {
    id: "hosp-6",
    name: "চাটমোহর উপজেলা স্বাস্থ্য কমপ্লেক্স",
    number: "01715-667788",
    description: "চাটমোহর এলাকার সরকারি চিকিৎসা সেবা কেন্দ্র ও জরুরি অ্যাম্বুলেন্স",
    category: "hospital"
  },
  {
    id: "hosp-7",
    name: "বেড়া উপজেলা স্বাস্থ্য কমপ্লেক্স",
    number: "01718-990011",
    description: "বেড়া পৌরসভা এলাকার জরুরি স্বাস্থ্যসেবা ও ডাক্তার বুকিং",
    category: "hospital"
  },
  {
    id: "hosp-8",
    name: "পাবনা অ্যাম্বুলেন্স সার্ভিস (বেসরকারি)",
    number: "01711-381440",
    description: "২৪ ঘণ্টা জরুরি রোগী স্থানান্তরের জন্য শীতাতপ নিয়ন্ত্রিত অ্যাম্বুলেন্স",
    category: "hospital"
  },

  // Police & Law Enforcement
  {
    id: "pol-1",
    name: "পাবনা জেলা পুলিশ কন্ট্রোল রুম",
    number: "01320-124498",
    description: "যেকোনো জরুরি আইনশৃঙ্খলা পরিস্থিতি ও অভিযোগ জানাতে সার্বক্ষণিক কন্ট্রোল রুম",
    category: "police"
  },
  {
    id: "pol-2",
    name: "পাবনা সদর থানা",
    number: "01320-124555",
    description: "পাবনা পৌরসভা ও সদর উপজেলা এলাকার আইনশৃঙ্খলা বিষয়ক সেবা",
    category: "police"
  },
  {
    id: "pol-3",
    name: "পুলিশ সুপার (এসপি) পাবনা",
    number: "01320-124400",
    description: "পাবনা জেলার পুলিশ সুপারের প্রধান কার্যালয় ও বিশেষ সেল",
    category: "police"
  },
  {
    id: "pol-4",
    name: "ঈশ্বরদী থানা",
    number: "01320-124600",
    description: "ঈশ্বরদী পৌরসভা ও ইপিজেড এলাকার নিরাপত্তা ও আইনি সহায়তা",
    category: "police"
  },
  {
    id: "pol-5",
    name: "চাটমোহর থানা",
    number: "01320-124700",
    description: "চাটমোহর অঞ্চলের পুলিশ স্টেশন ও সাধারণ ডায়েরি সেল",
    category: "police"
  },
  {
    id: "pol-6",
    name: "সাঁথিয়া থানা",
    number: "01320-124800",
    description: "সাঁথিয়া উপজেলা এলাকার আইনি নিরাপত্তা ও জরুরি টহল দল",
    category: "police"
  },

  // Fire Service
  {
    id: "fire-1",
    name: "পাবনা ফায়ার স্টেশন (সদর)",
    number: "01730-002233",
    description: "পাবনা সদর ফায়ার সার্ভিস কন্ট্রোল ও অগ্নি নির্বাপণ সেল",
    category: "fire"
  },
  {
    id: "fire-2",
    name: "ঈশ্বরদী ফায়ার স্টেশন",
    number: "01730-336644",
    description: "ঈশ্বরদী পৌরসভা ও রূপপুর প্রকল্প এলাকার জন্য জরুরি অগ্নিনির্বাপণ সেবা",
    category: "fire"
  },
  {
    id: "fire-3",
    name: "বেড়া ফায়ার স্টেশন",
    number: "01730-002234",
    description: "বেড়া ও আমিনপুর এলাকার যেকোনো অগ্নি দুর্ঘটনা মোকাবেলা দল",
    category: "fire"
  },
  {
    id: "fire-4",
    name: "চাটমোহর ফায়ার স্টেশন",
    number: "01730-002235",
    description: "চাটমোহর ও চলনবিল সংলগ্ন এলাকার অগ্নিনির্বাপণ কন্ট্রোল রুম",
    category: "fire"
  },

  // Utilities & Power
  {
    id: "util-1",
    name: "পাবনা পল্লী বিদ্যুৎ সমিতি-১ (সদর)",
    number: "01769-400100",
    description: "বিদ্যুৎ বিভ্রাট, ট্রান্সফরমার বিকল ও লাইনের অভিযোগের জন্য কন্ট্রোল",
    category: "utility"
  },
  {
    id: "util-2",
    name: "পাবনা পল্লী বিদ্যুৎ সমিতি-২ (ঈশ্বরদী)",
    number: "01769-400200",
    description: "ঈশ্বরদী ও সংলগ্ন পল্লী এলাকার বিদ্যুৎ সরবরাহ কন্ট্রোল সেল",
    category: "utility"
  },
  {
    id: "util-3",
    name: "পাবনা ওজোপাডিকো (বিদ্যুৎ অফিস)",
    number: "01715-998877",
    description: "পাবনা পৌরসভা শহরের প্রধান বিদ্যুৎ সরবরাহ ও অভিযোগ কেন্দ্র",
    category: "utility"
  },
  {
    id: "util-4",
    name: "পাবনা পৌরসভা পানি সরবরাহ শাখা",
    number: "0731-65355",
    description: "পৌর শহরের পানি সরবরাহ ও সুয়ারেজ লাইনের যেকোনো সমস্যার জন্য",
    category: "utility"
  },

  // Blood Donation Orgs
  {
    id: "blood-1",
    name: "পাবনা রেড ক্রিসেন্ট সোসাইটি",
    number: "01715-456789",
    description: "জরুরি রক্তদান, অক্সিজেন সিলিন্ডার সহায়তা ও প্রথমিক চিকিৎসার জন্য",
    category: "blood"
  },
  {
    id: "blood-2",
    name: "সন্ধানী (পাবনা মেডিকেল কলেজ শাখা)",
    number: "01724-445566",
    description: "জরুরি রক্তের গ্রুপ নির্ণয় ও রক্ত সংগ্রহে সহায়তাকারী স্বেচ্ছাসেবী প্রতিষ্ঠান",
    category: "blood"
  },
  {
    id: "blood-3",
    name: "পাবনা ব্লাড ডোনার্স ক্লাব",
    number: "01712-987654",
    description: "স্বেচ্ছাসেবী রক্তের গ্রুপ মেলাবার জন্য অনলাইন ও অফলাইন কন্ট্রোল টিম",
    category: "blood"
  }
];
