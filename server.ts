import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { ARTICLES } from "./src/data";

async function startServer() {
  const app = express();
  const PORT = 3000;

  let vite: any = null;

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
  }

  // Helper to fetch article details dynamically
  async function getArticleDetails(articleId: string, req: any) {
    try {
      const firestoreUrl = `https://firestore.googleapis.com/v1/projects/ai-studio-applet-webapp-90b75/databases/ai-studio-discoverpabna-0be40c85-111d-42ed-b81e-678e4b9d330e/documents/articles/${articleId}`;
      const response = await fetch(firestoreUrl);
      if (response.ok) {
        const data: any = await response.json();
        const title = data.fields?.title?.stringValue;
        const image = data.fields?.image?.stringValue;
        const content = data.fields?.content?.stringValue || "";
        const excerpt = data.fields?.excerpt?.stringValue || content.substring(0, 160);
        if (title) {
          return { title, image, description: excerpt };
        }
      }
    } catch (error) {
      console.error("Error fetching from articles collection:", error);
    }

    try {
      const firestoreUrl = `https://firestore.googleapis.com/v1/projects/ai-studio-applet-webapp-90b75/databases/ai-studio-discoverpabna-0be40c85-111d-42ed-b81e-678e4b9d330e/documents/submissions/${articleId}`;
      const response = await fetch(firestoreUrl);
      if (response.ok) {
        const data: any = await response.json();
        const title = data.fields?.title?.stringValue;
        const image = data.fields?.image?.stringValue || "/logo.png";
        const content = data.fields?.content?.stringValue || "";
        const excerpt = data.fields?.excerpt?.stringValue || content.substring(0, 160);
        if (title) {
          return { title, image, description: excerpt };
        }
      }
    } catch (error) {
      console.error("Error fetching from submissions collection:", error);
    }

    // Fallback to static articles list
    const staticArticle = ARTICLES.find((a) => a.id === articleId);
    if (staticArticle) {
      return {
        title: staticArticle.title,
        image: staticArticle.image,
        description: staticArticle.excerpt || staticArticle.content?.substring(0, 160) || ""
      };
    }

    return null;
  }

  // Handle / and /index.html with custom metadata logic
  const handleIndexRequest = async (req: express.Request, res: express.Response, next: express.NextFunction) => {
    try {
      const articleId = req.query.article as string || req.query.id as string;
      const htmlPath = process.env.NODE_ENV === "production"
        ? path.join(process.cwd(), 'dist', 'index.html')
        : path.join(process.cwd(), 'index.html');

      if (!fs.existsSync(htmlPath)) {
        return next();
      }

      let html = fs.readFileSync(htmlPath, 'utf8');

      if (process.env.NODE_ENV !== "production" && vite) {
        html = await vite.transformIndexHtml(req.originalUrl, html);
      }

      if (articleId) {
        const details = await getArticleDetails(articleId, req);
        if (details) {
          const title = details.title;
          const description = details.description.replace(/"/g, '&quot;').replace(/\n/g, ' ');
          let imageUrl = details.image;
          if (imageUrl.startsWith("/")) {
            imageUrl = `${req.protocol}://${req.get("host")}${imageUrl}`;
          }

          // Replace browser tab title
          html = html.replace(
            /<title>[^<]+<\/title>/,
            `<title>${title} — Discover Pabna</title>`
          );

          // Replace Open Graph Tags
          html = html.replace(
            /<meta property="og:title" content="[^"]+" \/>/,
            `<meta property="og:title" content="${title}" />`
          );
          html = html.replace(
            /<meta property="og:description" content="[^"]+" \/>/,
            `<meta property="og:description" content="${description}" />`
          );
          html = html.replace(
            /<meta property="og:image" content="[^"]+" \/>/,
            `<meta property="og:image" content="${imageUrl}" />`
          );

          // Replace Twitter Tags
          html = html.replace(
            /<meta property="twitter:title" content="[^"]+" \/>/,
            `<meta property="twitter:title" content="${title}" />`
          );
          html = html.replace(
            /<meta property="twitter:description" content="[^"]+" \/>/,
            `<meta property="twitter:description" content="${description}" />`
          );
        }
      }

      res.status(200).set({ 'Content-Type': 'text/html' }).end(html);
    } catch (error) {
      console.error("Index processing error:", error);
      next(error);
    }
  };

  app.get("/", handleIndexRequest);
  app.get("/index.html", handleIndexRequest);

  // Serve static assets in production
  if (process.env.NODE_ENV === "production") {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else if (vite) {
    app.use(vite.middlewares);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
