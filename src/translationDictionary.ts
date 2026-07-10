import { Article } from "./types";

export interface ArticleTranslation {
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  tags: string[];
  readTime: string;
  date: string;
}

export const CATEGORY_TRANSLATIONS: Record<string, string> = {
  "সব খবর": "All News",
  "পাবনার সংবাদ": "Pabna News",
  "সর্বশেষ সংবাদ": "Latest News",
  "জাতীয়": "National",
  "আন্তর্জাতিক": "International",
  "রাজনীতি": "Politics",
  "অর্থনীতি": "Economy",
  "বিজ্ঞান ও প্রযুক্তি": "Science & Tech",
  "ইতিহাস ও ঐতিহ্য": "History & Heritage",
  "দর্শনীয় স্থান": "Sightseeing",
  "খাবার ও কৃষ্টি": "Food & Culture",
  "ভ্রমণ তথ্য": "Travel Info",
  "শিক্ষা ও ক্যাম্পাস": "Education & Campus",
  "कृषि ও উন্নয়ন": "Agriculture & Dev",
  "কৃষি ও উন্নয়ন": "Agriculture & Dev",
  "খেলাধুলা": "Sports",
  "বিনোদন ও সাহিত্য": "Literature & Arts",
  "স্বাস্থ্য ও জীবনযাপন": "Health & Lifestyle",
  "পাঠকদের কলাম": "Readers' Column",
};

export const AUTHOR_TRANSLATIONS: Record<string, string> = {
  "বিজ্ঞান ও প্রযুক্তি প্রতিবেদক": "Science & Tech Reporter",
  "মেডিকেল জার্নাল": "Medical Journal",
  "পাবনা নগর প্রতিনিধি": "Pabna Correspondent",
  "ক্যাম্পাস প্রতিনিধি": "Campus Correspondent",
  "কৃষি প্রতিবেদক": "Agriculture Reporter",
  "ক্রীড়া প্রতিবেদক": "Sports Reporter",
  "সাহিত্য প্রতিনিধি": "Literature Correspondent",
  "পরিবেশ ও উন্নয়ন প্রতিবেদক": "Environment Reporter",
  "সংস্কৃতি ও শিল্পকলা ডেস্ক": "Culture & Arts Desk",
  "সম্পাদকীয় দল": "Editorial Team",
  "খাদ্য গবেষক": "Food Researcher",
  "ভ্রমণ লেখক": "Travel Writer",
  "ইতিহাসবিদ": "Historian"
};

export const TAG_TRANSLATIONS: Record<string, string> = {
  "রূপপুর": "Rooppur",
  "পারমাণবিক বিদ্যুৎ": "Nuclear Power",
  "ঈশ্বরদী": "Ishwardi",
  "উন্নয়ন": "Development",
  "হাসপাতাল": "Hospital",
  "ইতিহাস": "History",
  "হেমায়েতপুর": "Hemayetpur",
  "চিকিৎসা বিজ্ঞান": "Medical Science",
  "স্মার্ট_সিটি": "Smart_City",
  "পাবনা_পৌরসভা": "Pabna_Municipality",
  "উন্নয়ন_পরিকল্পনা": "Development_Plan",
  "পাবিপ্রবি": "PUST",
  "উচ্চশিক্ষা": "Higher_Education",
  "বিজ্ঞান_ও_প্রযুক্তি": "Science_and_Tech",
  "পাবনা_ক্যাম্পাস": "Pabna_Campus",
  "লিচু_চাষ": "Litchi_Farming",
  "কৃষি_বিপ্লব": "Agricultural_Revolution",
  "পাবনার_ফল": "Fruits_of_Pabna",
  "ফুটবল": "Football",
  "খেলাধুলা": "Sports",
  "পাবনা_স্টেডিয়াম": "Pabna_Stadium",
  "চ্যাম্পিয়ন": "Champion",
  "বন্দে_আলী_মিয়া": "Bande_Ali_Miah",
  "পল্লীকবি": "Rural_Poet",
  "বাংলা_সাহিত্য": "Bengali_Literature",
  "পাবনা_ঐতিহ্য": "Pabna_Heritage",
  "ইছামতি নদী": "Ichamati River",
  "পরিবেশ": "Environment",
  "নদী খনন": "River Dredging",
  "পাবনা শহর": "Pabna Town",
  "সুচিত্রা সেন": "Suchitra Sen",
  "চলচ্চিত্র": "Cinema",
  "পাবনা সদর": "Pabna Sadar",
  "জাদুঘর": "Museum",
  "ঐতিহ্য": "Heritage",
  "স্থাপত্য": "Architecture",
  "পদ্মা নদী": "Padma River",
  "খাবার": "Food",
  "খাঁটি ঘি": "Pure Ghee",
  "মাটির হাঁড়ি": "Clay Pot",
  "ধর্মীয়": "Religious",
  "মুঘল স্থাপত্য": "Mughal Architecture",
  "চাটমোহর": "Chatmohar",
  "প্রত্নতত্ত্ব": "Archaeology",
  "পাঠক_কলাম": "Reader_Column",
  "পাবনা": "Pabna",
  "পাঠকদের_কলাম": "Readers_Column"
};

export const UI_TRANSLATIONS: Record<string, string> = {
  "বার পঠিত": "views",
  "বার": "views",
  "পঠিত সময়:": "Read Time:",
  "পড়ুন": "Read",
  "গল্পটি পড়ুন ➔": "Read Article ➔",
  "মন্তব্যসমূহ": "Comments",
  "মন্তব্য করুন": "Write a Comment",
  "আপনার নাম": "Your Name",
  "মন্তব্যের কথা...": "Write comment here...",
  "মন্তব্য জমা দিন": "Submit Comment",
  "শেয়ার করুন": "Share",
  "লিঙ্ক কপি করুন": "Copy Link",
  "লিঙ্ক কপি হয়েছে!": "Link Copied!",
  "ফেসবুকে শেয়ার করুন": "Share on Facebook",
  "গল্পের ছবি গ্যালারি / অ্যালবাম": "Story Photo Gallery / Album",
  "টি ছবি": "photos",
  "বড় করে দেখুন": "Zoom In",
  "এখনও কোনো মন্তব্য করা হয়নি। প্রথম মন্তব্যকারী হোন!": "No comments yet. Be the first to comment!",
  "অনুগ্রহ করে নাম এবং মন্তব্য লিখুন": "Please enter name and comment",
  "পাঠকদের কলামে আপনার কলাম পাঠান": "Submit your column to Readers' Corner",
  "লেখকের নাম": "Author Name",
  "আপনার মতামত / খবর লিখুন...": "Write your opinion / news...",
  "ফিচার ছবি (URL)": "Feature Image (URL)",
  "মোবাইল নম্বর": "Mobile Number",
  "ইমেইল": "Email Address",
  "কলাম জমা দিন ➔": "Submit Column ➔",
  "আপনার কলামটি সফলভাবে জমা দেওয়া হয়েছে এবং অনুমোদনের অপেক্ষায় রয়েছে!": "Your column has been successfully submitted and is awaiting approval!",
  "কলাম লেখা সফল": "Column Submission Successful",
  "অনুগ্রহ করে সব প্রয়োজনীয় তথ্য সঠিক উপায়ে পূরণ করুন।": "Please fill in all the required information correctly."
};

export const translateCategory = (cat: string): string => CATEGORY_TRANSLATIONS[cat] || cat;
export const translateAuthor = (auth: string): string => AUTHOR_TRANSLATIONS[auth] || auth;
export const translateTag = (tag: string): string => TAG_TRANSLATIONS[tag] || tag;
export const translateTags = (tags: string[]): string[] => tags.map(translateTag);

export const translateReadTime = (time: string): string => {
  return time
    .replace("৫ মিনিট", "5 mins")
    .replace("৪ মিনিট", "4 mins")
    .replace("৩ মিনিট", "3 mins")
    .replace("২ মিনিট", "2 mins")
    .replace("১ মিনিট", "1 min")
    .replace("মিনিট", "mins")
    .replace(" মিনিট", " mins");
};

export const translateDate = (date: string): string => {
  // Convert Bangla months/dates to English if possible, or keep as is
  return date
    .replace("০", "0").replace("১", "1").replace("২", "2").replace("৩", "3").replace("৪", "4")
    .replace("৫", "5").replace("৬", "6").replace("৭", "7").replace("৮", "8").replace("৯", "9")
    .replace("জানুয়ারি", "Jan").replace("ফেব্রুয়ারি", "Feb").replace("মার্চ", "Mar").replace("এপ্রিল", "Apr")
    .replace("মে", "May").replace("জুন", "Jun").replace("জুলাই", "Jul").replace("আগস্ট", "Aug")
    .replace("সেপ্টেম্বর", "Sep").replace("অক্টোবর", "Oct").replace("নভেম্বর", "Nov").replace("ডিসেম্বর", "Dec");
};

export const ARTICLE_TRANSLATIONS: Record<string, ArticleTranslation> = {
  "rooppur-nuclear-plant": {
    title: "Rooppur Nuclear Power Plant: Pabna's Technological Triumph",
    excerpt: "Rooppur is Bangladesh's first nuclear power plant. Located in Ishwardi, this massive project is in full swing, promising a revolutionary role in solving the country's electricity shortage.",
    category: "Pabna News",
    author: "Science & Tech Reporter",
    readTime: "5 mins",
    date: "08 July, 2026",
    tags: ["Rooppur", "Nuclear Power", "Ishwardi", "Development"],
    content: `Rooppur Nuclear Power Plant, located on the banks of the Padma River in Ishwardi, Pabna, is progressing successfully as Bangladesh's largest and first nuclear power station. It represents the biggest and most complex engineering project in the country's science and technology history.

### Rooppur Project at the Peak of Technology
This project utilizes Russia's state-of-the-art 'VVER-1200' Generation III+ reactor, ensuring the highest level of safety against major accidents or natural disasters.

### Uranium Delivery and Historic Progress
Nuclear fuel (Uranium) has recently been successfully delivered to the Rooppur project. Bangladesh received this fuel from Russia with state honors, officially elevating Rooppur to the status of a fully fledged nuclear facility. This is a historic milestone for Bangladesh's energy security.

### Socio-Economic Transformation of Ishwardi & Pabna
The Rooppur project has dramatically transformed the economic and structural landscape of Ishwardi and the entire Pabna district:
1. **International Workplace:** Ishwardi has turned into a vibrant international hub with the presence of Russian, Belarusian, and other foreign engineers.
2. **Employment:** Thousands of local people have gained employment and developed into a highly skilled workforce.
3. **Infrastructure Development:** Road networks, modern high-rise residential buildings, and international-standard restaurants and hotels have emerged across Ishwardi.

The Rooppur Nuclear Power Plant is not just Pabna's pride, but a living symbol of Bangladesh's scientific advancement and dignity.`
  },
  "pabna-mental-hospital": {
    title: "Pabna Mental Hospital: A Legacy of Psychiatric Care",
    excerpt: "Established in 1957, Pabna Mental Hospital in Hemayetpur is the subcontinent's renowned specialized mental health center with a rich and diverse history.",
    category: "Travel Info",
    author: "Medical Journal",
    readTime: "4 mins",
    date: "28 June, 2026",
    tags: ["Hospital", "History", "Hemayetpur", "Medical Science"],
    content: `When Pabna is mentioned, one of the first names that comes to mind is the 'Pabna Mental Hospital'. Located in Hemayetpur village, about 5 kilometers west of Pabna town, this hospital is the largest specialized mental health care center in Bangladesh.

### History of Establishment
The hospital began its journey in 1957 through the dedicated efforts of Dr. Mohammad Kafil Uddin, the then Civil Surgeon of Pabna. Initially, it started in a rented house in Pabna town and was later moved to the vast Hemayetpur estate (around 111.25 acres of land) in 1958.

### Environment & Treatment Services
The hospital campus is surrounded by lush green trees and open fields, creating a serene environment that supports patients' peace of mind and recovery.
- **Bed Capacity:** Starting with fewer beds, it has now grown into a modern 500-bed hospital.
- **Therapeutic Approaches:** Patients are treated not only with medicine but also through recreational activities, music therapy, gardening, and cottage industries to help them reintegrate into normal life.
- **Indoor and Outdoor Care:** Hundreds of patients receive consultation and medication daily at the outpatient department at a nominal cost.

### Memories of the Estate House
Right next to the hospital is the historic estate house of Hemayet Sen. Though dilapidated now, it remains a point of curiosity for tourists. Many visit the Hemayetpur area to witness its peaceful, natural atmosphere closely tied to Pabna's history.`
  },
  "pabna-smart-city": {
    title: "Pabna Smart City Master Plan Announced",
    excerpt: "Pabna municipality announces a new mega master plan to transform Pabna into an eco-friendly, green, and sustainable smart city with digital technology.",
    category: "Latest News",
    author: "Pabna Correspondent",
    readTime: "3 mins",
    date: "08 July, 2026",
    tags: ["Smart_City", "Pabna_Municipality", "Development_Plan"],
    content: `A historic master plan has been announced to develop Pabna city into a modern, eco-friendly, and technology-driven 'Smart City'. Jointly initiated by the district administration and municipality, this long-term vision will transform Pabna's landscape over the coming years.

### Key Goals of the Master Plan
Several critical areas have been identified to build a Smart Pabna:
- **Smart Traffic & Parking:** Automated traffic signals at busy crossings and smart parking zones monitored by CCTV will be introduced to reduce traffic congestion.
- **Digital Citizen Services:** Services like birth registration, holding tax payments, trade licenses, and more will be available at home through a one-stop citizen app.
- **Waste Management & Bio-Plant:** A state-of-the-art waste-to-energy plant is being built to automatically collect municipal waste and convert it into compost and organic gas.
- **Greenery and Public Parks:** Beautiful walkways along the Ichamati River and a green amusement park in the heart of the city will be developed.

### Implementation Partners
This mega project is co-funded by the Local Government Division of Bangladesh and the Asian Development Bank (ADB). The Mayor stated, \"We want to build Pabna as a model city where tradition meets modern technology.\"`
  },
  "pust-campus-pride": {
    title: "PUST: Beacon of Higher Education in North Bengal",
    excerpt: "Since its founding in 2008, Pabna Science and Technology University has been leading higher education with excellent campus infrastructure and world-class laboratory facilities.",
    category: "Education & Campus",
    author: "Campus Correspondent",
    readTime: "4 mins",
    date: "08 July, 2026",
    tags: ["PUST", "Higher_Education", "Science_and_Tech", "Pabna_Campus"],
    content: `Pabna Science and Technology University (PUST) is one of the main drivers of higher education in North Bengal. Since its establishment in 2008, this university has earned a unique reputation for research in science, engineering, and technology.

### Modern Laboratories and World-Class Education
Currently, thousands of students are studying across 21 departments under 5 faculties at PUST. Computer Science, Electrical Engineering, and Applied Chemistry departments ensure high-quality education with state-of-the-art lab facilities. Joint research papers by faculty and students are published in prestigious international journals every year.

### Scenic Campus Infrastructure
Located in Rajapur, Pabna Sadar, the 30-acre campus is famous for its beautiful red-brick Lalon Shah Hall, Bangabandhu Hall, and Independence Square. The entire campus has high-speed Wi-Fi and a modern library containing hundreds of thousands of books and digital e-resources.

### Careers and Extra-Curricular Activities
In addition to education, PUST regularly organizes robotics, debating, science, and sports competitions. Various seminars and career boot camps are held to prepare students for the ICT and software industries.`
  },
  "ishwardi-litchi-harvest": {
    title: "Famous Litchi Harvest in Ishwardi",
    excerpt: "Known as the litchi capital, Ishwardi is celebrating a bumper harvest. Sweet Bombay, China-3, and Mozaffar varieties are heading all over Bangladesh, bringing smiles to farmers' faces.",
    category: "Agriculture & Dev",
    author: "Agriculture Reporter",
    readTime: "3 mins",
    date: "07 July, 2026",
    tags: ["Litchi_Farming", "Ishwardi", "Agricultural_Revolution", "Fruits_of_Pabna"],
    content: `Ishwardi sub-district of Pabna is rightly called the 'Litchi Capital' of Bangladesh. Due to favorable weather and fertile soil, Ishwardi witnesses a bumper litchi harvest every year. This year is no exception. Sweet Bombay and China-3 varieties are dominating the market.

### Litchi Varieties and Harvest Features
Ishwardi produces several highly famous litchi varieties:
1. **Bombay Litchi:** The most popular variety in Ishwardi, known for its large size, bright red color, and extreme juiciness.
2. **China-3:** Highly demanded in the market for its unparalleled sweet taste and tiny seed.
3. **Mozaffar (Local):** An early-ripening variety that enters the market at the start of the season.

### Boosting Rural Economy
Litchi orchards stretch for miles across hundreds of hectares in Joynagar, Salimpur, and Dashuria. During the litchi season, transactions worth millions of takas take place. Wholesalers from different districts buy directly from orchards to supply Dhaka and Chittagong. Local agricultural officers provide regular training and technological support to modernize litchi cultivation.`
  },
  "pabna-stadium-football": {
    title: "Football Tournament at Pabna Stadium",
    excerpt: "Pabna Mayor Gold Cup football tournament concludes with high tension and thousands of cheering fans. Ishwardi Sporting Club lifts the championship trophy.",
    category: "Sports",
    author: "Sports Reporter",
    readTime: "3 mins",
    date: "06 July, 2026",
    tags: ["Football", "Sports", "Pabna_Stadium", "Champion"],
    content: `The football craze has returned to Pabna's sports arena. The week-long 'Mayor Gold Cup Football Tournament 2026' concluded at the Pabna District Stadium with a grand ceremony. In a thrilling final, Ishwardi Sporting Club defeated Pabna Sadar XI 2-1 to lift the championship trophy.

### High Tension Final
Striker Shamim put Ishwardi XI ahead in the first 15 minutes with an excellent header. In the second half, Pabna Sadar fought back desperately and equalized in the 60th minute through a penalty. However, in the final minutes of the match, Nigerian forward Olusegun scored the winning goal from a counter-attack, sending Ishwardi fans into wild celebrations.

### Flood of Spectators
Pabna's love for football has always been unique. Fans flooded the stadium from early afternoon to watch the final. Overcrowded galleries proved how alive football is in this region. At the end of the match, the chief guest handed over the beautiful trophy and prize money to the champions and runners-up.`
  },
  "bande-ali-miah-literary": {
    title: "Bande Ali Miah: Literary Heritage of Pabna",
    excerpt: "Born in Radhanagar, Pabna, the legendary poet of rural Bengal, Bande Ali Miah, remains a timeless icon for Bengali children and literature lovers.",
    category: "Literature & Arts",
    author: "Literature Correspondent",
    readTime: "4 mins",
    date: "05 July, 2026",
    tags: ["Bande_Ali_Miah", "Rural_Poet", "Bengali_Literature", "Pabna_Heritage"],
    content: `Born in Radhanagar village of Pabna, the renowned writer Bande Ali Miah is a shining star of Bengali literature. His simple language capturing rural nature and lives earned him the title of 'Polli Kobi' (Rural Poet). His timeless children's rhymes and poems are an inseparable part of every Bengali's childhood.

### Memories of Timeless Literary Works
Born in 1906, Bande Ali Miah captured the scenic landscapes of the Padma and Ichamati rivers and the lives of rural people. His poems 'Our Village', 'Moynamotir Chor', and 'Jhorder Dine' are among the greatest assets of Bengali literature. He lit the lamp of knowledge in young minds through folk tales, stories, and novels.

### Cultural Heritage and Literary Practices in Pabna
The people of Pabna have always loved art, culture, and literature. Every year on the poet's birth anniversary, month-long fairs, literary festivals, and recitation competitions are organized. Pabna's historic Bonomali Institute and local literary societies work actively to preserve the memories and works of Bande Ali Miah, inspiring new generations to engage in creative writing.`
  },
  "ichamati-river-restore": {
    title: "Ichamati River Restoration: Revival of Pabna's Lifeline",
    excerpt: "Dredging and eviction drives are in full swing to save the historic Ichamati River, which flows through Pabna town. Residents look forward to its revival.",
    category: "Pabna News",
    author: "Environment Reporter",
    readTime: "4 mins",
    date: "07 July, 2026",
    tags: ["Ichamati River", "Environment", "River Dredging", "Pabna Town"],
    content: `The historical 'Ichamati River' is the soul and carrier of civilization in Pabna town. However, due to uncontrolled encroachment, waste, and plastic pollution over the past few decades, the river was turned into a dying drain. Recently, a major project has started under a joint initiative of the public and administration to restore the Ichamati River to its original form.

### History of Decline and Public Action
As a branch of the Padma and Jamuna rivers, the Ichamati was once Pabna's main trade route. But silt disconnected its source from the Padma, and the city's drainage system was channeled into it, choking the river. Residents' long-standing protests and movements inspired the administration to take massive steps.

### Eviction & Restoration Project
The Ichamati River Restoration Project is being implemented under the Ministry of Water Resources and the local administration:
- **Encroachment Removal:** Hundreds of illegal structures inside the river boundaries have been demolished.
- **Waste Removal:** Decades of accumulated silt and solid waste are being thoroughly cleaned using modern dredgers.
- **Padma Connection Re-establishment:** Connection canals are being dredged to bring back the natural flow of water from its source, the Padma River.

### Environmental & Scenic Benefits
Once fully dredged, the Ichamati River will help maintain groundwater levels, prevent logging in monsoon, and reduce town temperatures. Walkways and parks are planned on both banks, making it a beautiful leisure center for residents.`
  },
  "suchitra-sen-home": {
    title: "Suchitra Sen of Pabna: Ancestral Home and Golden Memories",
    excerpt: "The legendary heroine of Bengali cinema, Suchitra Sen, spent her childhood in Pabna town. A special report on her sweet memories and the museum.",
    category: "History & Heritage",
    author: "Culture & Arts Desk",
    readTime: "4 mins",
    date: "06 July, 2026",
    tags: ["Suchitra Sen", "Cinema", "Pabna Sadar", "Museum", "Heritage"],
    content: `Suchitra Sen is an immortal name in the history of Bengali cinema. The legendary actress grew up in a cozy ancestral home in Pabna town, and her spiritual connection to the land and people of Pabna remained unblemished.

### Childhood and Real Name
Born on April 6, 1931, in her ancestral home at Hemsagar Lane in Gopalpur, Pabna town, her real name was 'Roma Dasgupta'. Her father, Karunamoy Dasgupta, was a sanitary inspector of Pabna Municipality, and her mother, Indira Devi, was a homemaker. Roma studied up to class ten at Pabna Govt Girls' High School before moving to Kolkata in 1947 right before partition.

### Historical Liberation Movement
For a long time after independence, this ancestral home was illegally occupied by an influential group. Cultural activists, writers, and citizens of Pabna launched a massive movement for nearly three decades to reclaim it. Finally, in 2014, the Supreme Court ruled in favor of reclaiming the home to preserve her memory.

### Present Suchitra Sen Memorial Archive
The home has been transformed into a beautiful 'Memorial Museum' under the Ministry of Cultural Affairs. Key attractions include:
- **Movie Posters:** Rare posters and galleries of legendary movies starring Suchitra Sen.
- **Family Album:** Beautiful black-and-white photos of her childhood, school days in Pabna, and acting career.
- **Digital Documentary:** A digital setup for screening clips of her movies and documentaries on her life.

Every day, movie lovers and tourists from home and abroad visit the house to feel the essence of her childhood. It is a true treasure of Pabna's cultural heritage.`
  },
  "hardinge-bridge": {
    title: "Hardinge Bridge: A Century of Architectural Marvel",
    excerpt: "Standing tall on the Padma River since 1915, the historic Hardinge Railway Bridge continues to connect North and South Bengal with supreme elegance.",
    category: "History & Heritage",
    author: "Editorial Team",
    readTime: "5 mins",
    date: "05 July, 2026",
    tags: ["Heritage", "Architecture", "Ishwardi", "Padma River"],
    content: `The legendary railway bridge 'Hardinge Bridge', standing strong on the Padma River, is not just a transport link but a unique part of our proud history. Opened in 1915, this bridge is globally famous for its outstanding engineering and durability.

### Project Background
In the late 19th century, a direct railway connection was needed between Assam, Tripura, North Bengal, and Kolkata. The Eastern Bengal Railway proposed building a bridge over the Padma River in 1889. Following extensive surveys and planning, construction began in 1910.

### Engineering & Architectural Wonder
The bridge was built based on a marvelous design by engineer Sir Robert William Gales, while the main design was done by Sir Alexander Rendel. The bridge consists of 15 steel spans, each 350 feet long, along with 3 land spans on each side. The total length of the bridge is approximately 5,894 feet (1.8 km).

### Inauguration & Naming
The construction took nearly 5 years, with 24,000 workers working tirelessly. On March 4, 1915, Lord Hardinge, the then Viceroy of India, officially inaugurated the bridge, which was named 'Hardinge Bridge' in his honor.

### Damage and Restoration in the Liberation War
The bridge was severely damaged during the 1971 Liberation War. A Pakistani shell hit the 12th span, causing it to collapse into the Padma River. After independence, with the assistance of Indian Railway engineers and Bangladeshi railway workers, the bridge was quickly restored in 1972, restarting railway communication.

Even after more than a century, Hardinge Bridge stands tall with its perfect engineering and resilience. Connecting Ishwardi of Pabna and Bheramara of Kushtia, it drives the economy and remains a spectacular tourist site.`
  },
  "pabna-ghee": {
    title: "Famous Ghee of Pabna: Traditional Taste Packed in Clay Pots",
    excerpt: "Pabna's pure ghee is famous for its royal aroma and traditional granular texture, packed beautifully in red clay pots for generations.",
    category: "Food & Culture",
    author: "Food Researcher",
    readTime: "4 mins",
    date: "04 July, 2026",
    tags: ["Food", "Heritage", "Pure Ghee", "Clay Pot"],
    content: `In Bengali celebrations or daily meals, a spoonful of pure ghee completes the experience. And if it is Pabna's traditional fragrant ghee, it is unmatched! The aroma and royal taste of Pabna's ghee have made it famous across Bangladesh.

### Traditional Process of Preparation
Dense milk is collected from high-quality cattle bred in the vast pastures (Chars) of the Pabna region. Butter or buttermilk is churned first, then boiled with precise wood fires in cauldrons to create the fragrant golden ghee. No artificial flavors or preservatives are added.

### The Clay Pot Tradition
The most attractive aspect of Pabna's ghee is its traditional packing. It is packed in red clay pots (ranging from 250g to several kgs). The clay's unique moisture control helps preserve the granular texture and enticing aroma of the ghee for a long time. The mouth of the pot is secured with cotton cloth and sealed with red threads.

### Why is Pabna's Ghee Unique?
1. **100% Natural:** Made using traditional methods without any adulteration.
2. **Exquisite Aroma:** Churning and deep-boiling the butter creates a rich, royal fragrance.
3. **Granular Texture:** Upon cooling, the ghee takes on a granular form, the hallmark of pure ghee.

Even today, the demand for Pabna's ghee is sky-high for weddings and festive cooking, passed down through generations of craftsmen.`
  },
  "satsang-ashram": {
    title: "Thakur Anukulchandra Satsang Ashram in Himayetpur",
    excerpt: "Located on the banks of the Padma River, this tranquil ashram preserves the memories of Sri Sri Thakur Anukulchandra, drawing thousands of devotees.",
    category: "Sightseeing",
    author: "Travel Writer",
    readTime: "4 mins",
    date: "02 July, 2026",
    tags: ["Sightseeing", "Religious", "Hemayetpur", "Padma River"],
    content: `Located just 5 kilometers west of Pabna town in Hemayetpur village, the Satsang Ashram of Sri Sri Thakur Anukulchandra is a massive center of spirituality and humanity, and one of Pabna's most popular sights.

### Life of Thakur Anukulchandra & Ashram Foundation
Born in this Himayetpur village in 1888, Sri Sri Thakur Anukulchandra was a physician, philosopher, educator, and spiritual guide. He founded the Satsang Ashram to serve humanity and foster spiritual practice, promoting the core principles of 'Yajan', 'Yaajan', and 'Ishtabhriti'.

### Serene Ashram Environment
The ashram is built on a vast, peaceful area directly on the banks of the Padma River. It is surrounded by neat rows of Debdaru and Bokul trees, giving the entire area a divine atmosphere. Inside the ashram, there are:
- **Memorial Temple:** Preserving various items used by the Thakur and photographs of his life.
- **Prayer Hall:** Where collective prayers and chanting are held every morning and evening.
- **Charitable Hospital & Library:** Providing free health care to local poor people and books for knowledge seekers.

### Gathering of Devotees
Every year on his birth anniversary and during various festivals, hundreds of thousands of devotees gather here from home and abroad (especially India, Nepal, and Sri Lanka). People from all paths of life find deep mental peace here.`
  },
  "chatmohar-mosque": {
    title: "Chatmohar Shahi Mosque: Mughal Legacy in North Bengal",
    excerpt: "Built in 1581 during the reign of Emperor Akbar, this 450-year-old three-domed mosque is an outstanding archaeological treasure of North Bengal.",
    category: "History & Heritage",
    author: "Historian",
    readTime: "3 mins",
    date: "30 June, 2026",
    tags: ["History", "Mughal Architecture", "Chatmohar", "Archaeology"],
    content: `Located in the Chatmohar sub-district headquarters of Pabna, the historic 'Chatmohar Shahi Mosque' is one of Bangladesh's most important archaeological assets and an outstanding proof of early Mughal architecture in North Bengal.

### History of Construction
According to a Persian inscription on the entrance (now preserved in Varendra Research Museum, Rajshahi), this mosque was built in 1581 AD (989 AH) during the reign of Mughal Emperor Akbar. It was built by Khan-i-Zaman, brother of Masum Khan Kabuli, the leader of the Kakshal rebellion.

### Architectural Style & Design
The mosque is a three-domed structure constructed with baked bricks and lime-surki mortar.
- **Domes & Arches:** Three elegant circular domes rest on the roof, with three arched entrances on the eastern wall.
- **Ornamentation:** The walls once featured exquisite terracotta relief plaques, remnants of which can still be seen today.
- **Wall Thickness:** Following ancient Mughal traditions, the walls are extremely thick (about 4.5 feet), keeping the interior cool even during peak summer.

### Restoration & Present State
Over centuries of neglect, the mosque fell into ruins. In the 1980s, the Department of Archaeology restored this historical structure while retaining its original form. Regular prayers are held here today, and it remains a popular destination for history enthusiasts.`
  }
};

export function getTranslatedArticle(article: Article, lang: "bn" | "en"): Article {
  if (lang === "bn") return article;

  const trans = ARTICLE_TRANSLATIONS[article.id];
  if (trans) {
    return {
      ...article,
      title: trans.title,
      excerpt: trans.excerpt,
      content: trans.content,
      category: trans.category,
      author: trans.author,
      readTime: trans.readTime,
      date: trans.date,
      tags: trans.tags
    };
  }

  // Fallback translation rules for user columns or missing translations
  return {
    ...article,
    title: article.titleEn || article.title,
    category: translateCategory(article.category),
    author: translateAuthor(article.author),
    readTime: translateReadTime(article.readTime),
    tags: translateTags(article.tags),
    date: translateDate(article.date)
  };
}
