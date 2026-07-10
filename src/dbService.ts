import { 
  db, 
  collection, 
  getDocs, 
  doc, 
  setDoc, 
  deleteDoc, 
  query, 
  onSnapshot,
  updateDoc,
  increment
} from "./firebase";
import { Article, Comment, TickerItem, ViewerSubmission, SiteSettings, Subscriber } from "./types";
import { ARTICLES, TICKER_ITEMS } from "./data";

const ARTICLES_COLLECTION = "articles";
const COMMENTS_COLLECTION = "comments";
const TICKER_COLLECTION = "ticker_items";
const SUBMISSIONS_COLLECTION = "submissions";
const SETTINGS_COLLECTION = "site_settings";
const SUBSCRIBERS_COLLECTION = "subscribers";

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null): void {
  const errMsg = error instanceof Error ? error.message : String(error);
  const errInfo: FirestoreErrorInfo = {
    error: errMsg,
    authInfo: {}, // No Auth configured in this application
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  
  // Guard against throwing exceptions on harmless offline network sync/unavailable warnings
  const isOfflineError = 
    errMsg.includes('unavailable') || 
    errMsg.includes('Could not reach') || 
    errMsg.includes('offline') || 
    errMsg.includes('Connection failed');

  if (isOfflineError) {
    console.warn("Firestore is gracefully operating in offline cache mode.");
    return;
  }
  
  throw new Error(JSON.stringify(errInfo));
}

// Seed the database with initial articles if empty
export async function seedDatabaseIfEmpty() {
  try {
    // Seed articles
    const q = query(collection(db, ARTICLES_COLLECTION));
    const snapshot = await getDocs(q);
    
    if (snapshot.empty) {
      console.log("Firestore is empty. Seeding initial articles...");
      for (const article of ARTICLES) {
        try {
          await setDoc(doc(db, ARTICLES_COLLECTION, article.id), {
            ...article,
            createdAt: Date.now()
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, `${ARTICLES_COLLECTION}/${article.id}`);
        }
      }
      console.log("Seeding completed successfully.");
    } else {
      // If not empty, check and seed any new articles that are missing from the live database
      const existingIds = new Set(snapshot.docs.map(doc => doc.id));
      for (const article of ARTICLES) {
        if (!existingIds.has(article.id)) {
          console.log(`Seeding new missing article: ${article.title}`);
          try {
            await setDoc(doc(db, ARTICLES_COLLECTION, article.id), {
              ...article,
              createdAt: Date.now()
            });
          } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, `${ARTICLES_COLLECTION}/${article.id}`);
          }
        }
      }
    }

    // Seed ticker items
    const qTicker = query(collection(db, TICKER_COLLECTION));
    const tickerSnapshot = await getDocs(qTicker);
    
    if (tickerSnapshot.empty) {
      console.log("Firestore ticker_items is empty. Seeding initial tickers...");
      for (const item of TICKER_ITEMS) {
        try {
          await setDoc(doc(db, TICKER_COLLECTION, item.id), {
            ...item,
            createdAt: Date.now()
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, `${TICKER_COLLECTION}/${item.id}`);
        }
      }
      console.log("Seeding ticker items completed successfully.");
    }

    // Seed initial reader submissions if empty to make the portal active and lively on first visit
    const qSubmissions = query(collection(db, SUBMISSIONS_COLLECTION));
    const submissionsSnapshot = await getDocs(qSubmissions);

    if (submissionsSnapshot.empty) {
      console.log("Firestore submissions is empty. Seeding initial reader columns...");
      const initialSubmissions: ViewerSubmission[] = [
        {
          id: "seed-sub-1",
          title: "পাবনার মিষ্টি আর দইয়ের ঐতিহ্য: এক টুকরো স্মৃতি",
          author: "মোহাম্মদ রফিকুল ইসলাম",
          content: "পাবনা মানেই আমার শৈশবের এক মধুর স্মৃতি। যখনই গ্রীষ্মের ছুটিতে নানাবাড়িতে যেতাম, সাঁথিয়ার বিখ্যাত রসগোল্লা আর সুগন্ধি খাঁটি ঘিয়ের সুবাসে মন ভরে যেত। আমাদের পাবনার ঘিয়ের যে সুখ্যাতি তা কেবল স্বাদেই নয়, লাল মাটির হাঁড়িতে এর সংরক্ষণের ঐতিহ্যও অন্যরকম। আজকের দিনে এই ঐতিহ্যগুলোকে টিকিয়ে রাখা আমাদের সবার দায়িত্ব।",
          category: "খাবার ও কৃষ্টি",
          approved: true,
          createdAt: Date.now() - 3600000 * 5,
          date: new Date(Date.now() - 3600000 * 5).toLocaleDateString("bn-BD", { year: "numeric", month: "long", day: "numeric" }),
          image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "seed-sub-2",
          title: "পদ্মা তীরের শান্ত বিকেল ও রূপপুরের স্বপ্ন",
          author: "সানজিদা রহমান",
          content: "ঈশ্বরদীর রূপপুরের পদ্মা নদী আজ কেবল এক প্রাকৃতিক সৌন্দর্যই নয়, বরং দেশের সবচেয়ে বড় মেগা প্রকল্প রূপপুর পারমাণবিক বিদ্যুৎ কেন্দ্রের সাক্ষী। শান্ত বিকেলে যখন পদ্মা নদীর তীরে দাঁড়িয়ে মৃদু বাতাস অনুভব করি, তখন একদিকে অতীতের শান্তিময় গ্রাম্য জীবন আর অন্যদিকে ভবিষ্যতের উন্নত প্রযুক্তির এক অপূর্ব মেলবন্ধন চোখ জুড়িয়ে দেয়।",
          category: "ভ্রমণ তথ্য",
          approved: true,
          createdAt: Date.now() - 3600000 * 2,
          date: new Date(Date.now() - 3600000 * 2).toLocaleDateString("bn-BD", { year: "numeric", month: "long", day: "numeric" }),
          image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "seed-sub-3",
          title: "চলন বিলের রূপালী জল ও মাঝির গান",
          author: "আহমেদ হাসিব",
          content: "বর্ষাকালে চলন বিলের রূপ যে কতটা অপরূপ হতে পারে, তা নিজ চোখে না দেখলে বিশ্বাস করা অসম্ভব। ভাঙ্গুড়ার দিক দিয়ে যখন নৌকায় চড়ে চলন বিলের দিগন্ত বিস্তৃত জলরাশির বুক চিরে এগিয়ে চলি, তখন নিজেকে প্রকৃতির এক ক্ষুদ্র অংশ মনে হয়। বিলের বুক চিরে বয়ে চলা ঠাণ্ডা হাওয়া আর মাঝির ভাটায়ালি গান জীবনের সব ক্লান্তি ধুয়ে মুছে সাফ করে দেয়।",
          category: "দর্শনীয় স্থান",
          approved: true,
          createdAt: Date.now() - 3600000 * 1,
          date: new Date(Date.now() - 3600000 * 1).toLocaleDateString("bn-BD", { year: "numeric", month: "long", day: "numeric" }),
          image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80"
        }
      ];

      for (const item of initialSubmissions) {
        try {
          await setDoc(doc(db, SUBMISSIONS_COLLECTION, item.id), item);
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, `${SUBMISSIONS_COLLECTION}/${item.id}`);
        }
      }
      console.log("Seeding initial reader submissions completed successfully.");
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, ARTICLES_COLLECTION);
  }
}

// Helper function to extract or parse timestamp for sorting
function getArticleTimestamp(article: Article): number {
  if (article.createdAt) return article.createdAt;
  
  // Try to extract timestamp from ID like "article-1720510123456"
  if (article.id && article.id.startsWith("article-")) {
    const tsStr = article.id.substring(8);
    const ts = parseInt(tsStr);
    if (!isNaN(ts)) return ts;
  }
  
  return 0; // Seed articles with no createdAt default to 0 (older than custom articles)
}

// Subscribe to articles in real-time
export function subscribeArticles(callback: (articles: Article[]) => void) {
  const q = collection(db, ARTICLES_COLLECTION);
  return onSnapshot(q, (snapshot) => {
    const articlesList: Article[] = [];
    snapshot.forEach((doc) => {
      articlesList.push(doc.data() as Article);
    });
    
    // Get the natural order array of seed IDs to preserve original order of seed articles
    const SEED_IDS_ORDER = ARTICLES.map((a) => a.id);
    
    // Sort so featured articles are first, then by date/id descending (newest first)
    const sorted = [...articlesList].sort((a, b) => {
      // 1. Featured articles always first (if defined)
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      
      // 2. Sort by creation timestamp descending (newest first)
      const aTime = getArticleTimestamp(a);
      const bTime = getArticleTimestamp(b);
      
      // If timestamps are significantly different (more than 10 seconds apart),
      // sort by timestamp descending (newest first)
      if (Math.abs(aTime - bTime) > 10000) {
        return bTime - aTime;
      }
      
      // 3. Fallback for identical/close timestamps (e.g., bulk seeded articles)
      // Use original order in ARTICLES array
      const aIndex = SEED_IDS_ORDER.indexOf(a.id);
      const bIndex = SEED_IDS_ORDER.indexOf(b.id);
      
      if (aIndex !== -1 && bIndex !== -1) {
        return aIndex - bIndex; // Preserve original seeded order (ascending index)
      }
      
      // If one is seed and another is custom, the custom one is newer/first
      if (aIndex !== -1 && bIndex === -1) return 1;
      if (aIndex === -1 && bIndex !== -1) return -1;
      
      // Standard fallback descending comparison
      return b.id.localeCompare(a.id);
    });
    
    callback(sorted);
  }, (error) => {
    handleFirestoreError(error, OperationType.GET, ARTICLES_COLLECTION);
  });
}

// Subscribe to comments in real-time
export function subscribeComments(callback: (comments: Comment[]) => void) {
  const q = collection(db, COMMENTS_COLLECTION);
  return onSnapshot(q, (snapshot) => {
    const commentsList: Comment[] = [];
    snapshot.forEach((doc) => {
      commentsList.push({ id: doc.id, ...doc.data() } as Comment);
    });
    callback(commentsList);
  }, (error) => {
    handleFirestoreError(error, OperationType.GET, COMMENTS_COLLECTION);
  });
}

// Subscribe to ticker items in real-time
export function subscribeTickerItems(callback: (items: TickerItem[]) => void) {
  const q = collection(db, TICKER_COLLECTION);
  return onSnapshot(q, (snapshot) => {
    const itemsList: TickerItem[] = [];
    snapshot.forEach((doc) => {
      itemsList.push(doc.data() as TickerItem);
    });
    // Sort dynamically by id numeric conversion or fallback alphabetically
    const sorted = [...itemsList].sort((a, b) => {
      const aNum = parseInt(a.id);
      const bNum = parseInt(b.id);
      if (!isNaN(aNum) && !isNaN(bNum)) {
        return aNum - bNum;
      }
      return a.id.localeCompare(b.id);
    });
    callback(sorted);
  }, (error) => {
    handleFirestoreError(error, OperationType.GET, TICKER_COLLECTION);
  });
}

// Subscribe to submissions in real-time
export function subscribeSubmissions(callback: (submissions: ViewerSubmission[]) => void) {
  const q = collection(db, SUBMISSIONS_COLLECTION);
  return onSnapshot(q, (snapshot) => {
    const submissionsList: ViewerSubmission[] = [];
    snapshot.forEach((doc) => {
      submissionsList.push(doc.data() as ViewerSubmission);
    });
    // Sort by createdAt descending (most recent first)
    const sorted = [...submissionsList].sort((a, b) => b.createdAt - a.createdAt);
    callback(sorted);
  }, (error) => {
    handleFirestoreError(error, OperationType.GET, SUBMISSIONS_COLLECTION);
  });
}

// Add an article
export async function saveArticle(article: Article) {
  try {
    await setDoc(doc(db, ARTICLES_COLLECTION, article.id), {
      ...article,
      createdAt: article.createdAt || Date.now(),
      updatedAt: Date.now()
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${ARTICLES_COLLECTION}/${article.id}`);
  }
}

// Increment view counter of an article
export async function incrementArticleViews(id: string) {
  try {
    const articleRef = doc(db, ARTICLES_COLLECTION, id);
    await updateDoc(articleRef, {
      views: increment(1)
    }).catch(async (err) => {
      // If it fails (e.g. document not found in articles), try incrementing in submissions collection
      const submissionRef = doc(db, SUBMISSIONS_COLLECTION, id);
      await updateDoc(submissionRef, {
        views: increment(1)
      });
    });
  } catch (error) {
    // Console warning only to prevent user disruptions, with offline-ready recovery
    console.warn("Failed to increment views. Detail:", error);
  }
}

// Increment share counter of an article
export async function incrementArticleShares(id: string) {
  try {
    const articleRef = doc(db, ARTICLES_COLLECTION, id);
    await updateDoc(articleRef, {
      shares: increment(1)
    }).catch(async (err) => {
      // If it fails (e.g. document not found in articles), try incrementing in submissions collection
      const submissionRef = doc(db, SUBMISSIONS_COLLECTION, id);
      await updateDoc(submissionRef, {
        shares: increment(1)
      });
    });
  } catch (error) {
    console.warn("Failed to increment shares. Detail:", error);
  }
}

// Delete an article
export async function removeArticle(id: string) {
  try {
    await deleteDoc(doc(db, ARTICLES_COLLECTION, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${ARTICLES_COLLECTION}/${id}`);
  }
}

// Add a comment
export async function saveComment(comment: Comment) {
  try {
    await setDoc(doc(db, COMMENTS_COLLECTION, comment.id), {
      articleId: comment.articleId,
      author: comment.author,
      text: comment.text,
      date: comment.date,
      createdAt: Date.now()
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${COMMENTS_COLLECTION}/${comment.id}`);
  }
}

// Add/Update a ticker item
export async function saveTickerItem(item: TickerItem) {
  try {
    await setDoc(doc(db, TICKER_COLLECTION, item.id), item);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${TICKER_COLLECTION}/${item.id}`);
  }
}

// Delete a ticker item
export async function removeTickerItem(id: string) {
  try {
    await deleteDoc(doc(db, TICKER_COLLECTION, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${TICKER_COLLECTION}/${id}`);
  }
}

// Add/Update a viewer submission (save to review or update state)
export async function saveSubmission(submission: ViewerSubmission) {
  try {
    await setDoc(doc(db, SUBMISSIONS_COLLECTION, submission.id), submission);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${SUBMISSIONS_COLLECTION}/${submission.id}`);
  }
}

// Delete a viewer submission (reject/delete)
export async function removeSubmission(id: string) {
  try {
    await deleteDoc(doc(db, SUBMISSIONS_COLLECTION, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${SUBMISSIONS_COLLECTION}/${id}`);
  }
}

// Subscribe to site settings in real-time
export function subscribeSiteSettings(callback: (settings: SiteSettings | null) => void) {
  const q = collection(db, SETTINGS_COLLECTION);
  return onSnapshot(q, (snapshot) => {
    let activeSettings: SiteSettings | null = null;
    snapshot.forEach((doc) => {
      activeSettings = { id: doc.id, ...doc.data() } as SiteSettings;
    });
    callback(activeSettings);
  }, (error) => {
    handleFirestoreError(error, OperationType.GET, SETTINGS_COLLECTION);
  });
}

// Add/Update site settings
export async function saveSiteSettings(settings: SiteSettings) {
  try {
    await setDoc(doc(db, SETTINGS_COLLECTION, settings.id), settings);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${SETTINGS_COLLECTION}/${settings.id}`);
  }
}

// Save a newsletter subscriber email address
export async function saveSubscriber(subscriber: Subscriber) {
  try {
    await setDoc(doc(db, SUBSCRIBERS_COLLECTION, subscriber.id), subscriber);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${SUBSCRIBERS_COLLECTION}/${subscriber.id}`);
  }
}

