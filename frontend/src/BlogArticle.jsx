import React, { useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { ArrowLeft, ArrowUpRight, BookOpen } from "lucide-react";
import { useParams } from "react-router-dom";
import { portfolioData } from "./data/kishandata";
import "./blogArticle.css";

const setMetaContent = (selector, content) => {
  const existing = document.head.querySelector(selector);
  const element = existing || document.createElement("meta");
  const previousContent = element.getAttribute("content");
  if (!existing) document.head.appendChild(element);
  element.setAttribute("content", content);
  return () => {
    if (!existing) element.remove();
    else if (previousContent === null) element.removeAttribute("content");
    else element.setAttribute("content", previousContent);
  };
};

const setCanonical = (href) => {
  const existing = document.head.querySelector('link[rel="canonical"]');
  const element = existing || document.createElement("link");
  const previousHref = element.getAttribute("href");
  if (!existing) document.head.appendChild(element);
  element.setAttribute("rel", "canonical");
  element.setAttribute("href", href);
  return () => {
    if (!existing) element.remove();
    else if (previousHref === null) element.removeAttribute("href");
    else element.setAttribute("href", previousHref);
  };
};

const setStructuredData = (value) => {
  const existing = document.getElementById("blogposting-jsonld");
  const element = existing || document.createElement("script");
  const previousText = element.textContent;
  if (!existing) {
    element.id = "blogposting-jsonld";
    element.type = "application/ld+json";
    document.head.appendChild(element);
  }
  element.textContent = JSON.stringify(value);
  return () => {
    if (!existing) element.remove();
    else element.textContent = previousText;
  };
};

const BlogArticle = () => {
  const { slug } = useParams();
  const article = (portfolioData.blogPosts || []).find((post) => post.slug === slug);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = article
      ? article.seoTitle || `${article.title} — ${portfolioData.personal.name}`
      : "Article not found — Kishan Rana Ghosh";

    if (!article) {
      const restoreRobots = setMetaContent('meta[name="robots"]', "noindex,follow");
      return () => {
        document.title = previousTitle;
        restoreRobots();
      };
    }

    const siteUrl = (article.siteUrl || portfolioData.personal.portfolio).replace(/\/$/, "");
    const canonicalUrl = `${siteUrl}${article.path}`;
    const imageUrl = new URL(article.coverImage, siteUrl).href;
    const description = article.excerpt;
    const cleanText = article.content.replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/[>#*_`]/g, " ");
    const wordCount = cleanText.trim().split(/\s+/).filter(Boolean).length;
    const schema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      mainEntityOfPage: { "@type": "WebPage", "@id": canonicalUrl },
      headline: article.title,
      description,
      image: (article.images || [article.coverImage]).map((image) => new URL(image, siteUrl).href),
      datePublished: article.datePublished,
      dateModified: article.datePublished,
      author: { "@type": "Person", name: portfolioData.personal.name, url: siteUrl },
      publisher: { "@type": "Person", name: portfolioData.personal.name, url: siteUrl },
      articleSection: article.category,
      keywords: article.keywords,
      wordCount,
      timeRequired: "PT6M",
      inLanguage: "en",
      isAccessibleForFree: true,
    };

    const restore = [
      setMetaContent('meta[name="description"]', description),
      setMetaContent('meta[name="robots"]', "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1"),
      setMetaContent('meta[name="author"]', portfolioData.personal.name),
      setMetaContent('meta[property="og:type"]', "article"),
      setMetaContent('meta[property="og:title"]', article.seoTitle || article.title),
      setMetaContent('meta[property="og:description"]', description),
      setMetaContent('meta[property="og:url"]', canonicalUrl),
      setMetaContent('meta[property="og:image"]', imageUrl),
      setMetaContent('meta[property="og:image:alt"]', "Diagram showing the steps from entering a URL to a webpage rendering"),
      setMetaContent('meta[property="og:site_name"]', portfolioData.personal.name),
      setMetaContent('meta[property="article:published_time"]', article.datePublished),
      setMetaContent('meta[property="article:modified_time"]', article.datePublished),
      setMetaContent('meta[property="article:author"]', portfolioData.personal.name),
      setMetaContent('meta[property="og:locale"]', "en_US"),
      setMetaContent('meta[property="article:section"]', article.category),
      setMetaContent('meta[name="twitter:card"]', "summary_large_image"),
      setMetaContent('meta[name="twitter:title"]', article.seoTitle || article.title),
      setMetaContent('meta[name="twitter:description"]', description),
      setMetaContent('meta[name="twitter:image"]', imageUrl),
      setCanonical(canonicalUrl),
      setStructuredData(schema),
    ];

    return () => {
      document.title = previousTitle;
      restore.reverse().forEach((restoreTag) => restoreTag());
    };
  }, [article]);

  if (!article) {
    return (
      <main className="blog-page blog-page--missing">
        <a className="blog-back" href="/#notes"><ArrowLeft size={15} /> Back to field notes</a>
        <h1>This article isn’t here.</h1>
        <p>It may have moved, or the link may be incomplete.</p>
      </main>
    );
  }

  return (
    <div className="blog-page">
      <header className="blog-header">
        <a className="blog-brand" href="/" aria-label="Kishan Rana Ghosh home">K<span>.</span>RG</a>
        <a className="blog-back" href="/#notes"><ArrowLeft size={14} /> All field notes</a>
        <a className="blog-source" href={article.mediumUrl} target="_blank" rel="noopener noreferrer">Read on Medium <ArrowUpRight size={14} /></a>
      </header>

      <main className="blog-article">
        <div className="blog-article__kicker"><span>{article.category}</span><span>{article.readTime}</span></div>
        <h1>{article.title}</h1>
        <p className="blog-article__dek">{article.excerpt}</p>
        <div className="blog-byline">
          <img src="/kishan-portrait.png" alt="" />
          <div><strong>{article.author}</strong><span>{article.date}</span></div>
          <span className="blog-byline__reading"><BookOpen size={14} /> {article.readTime}</span>
        </div>

        {article.coverImage && (
          <figure className="blog-cover">
            <img src={article.coverImage} alt="Overview diagram showing the journey from entering a URL to a rendered webpage" />
            <figcaption>From a URL to a rendered page — the whole trip, at a glance.</figcaption>
          </figure>
        )}

        <article className="blog-prose">
          <ReactMarkdown
            components={{
              img: ({ src, alt }) => (
                <figure className="blog-figure">
                  <img src={src} alt={alt || "Article diagram"} loading="lazy" />
                  {alt && <figcaption>{alt}</figcaption>}
                </figure>
              ),
              a: ({ href, children }) => {
                const external = /^https?:\/\//i.test(href || "");
                return <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{children}</a>;
              },
            }}
          >
            {article.content}
          </ReactMarkdown>
        </article>

        <aside className="blog-article__source">
          <span>KEEP READING</span>
          <p>Originally published on Medium. The diagrams are reproduced here from the original article.</p>
          <a href={article.mediumUrl} target="_blank" rel="noopener noreferrer">Open the original article <ArrowUpRight size={15} /></a>
        </aside>
        <footer className="blog-article__footer"><a href="/#notes"><ArrowLeft size={14} /> Back to field notes</a><span>KISHAN RANA GHOSH · {new Date().getFullYear()}</span></footer>
      </main>
    </div>
  );
};

export default BlogArticle;
