import { useEffect } from 'react';
import About from './pages/About.jsx';
import Blog from './pages/Blog.jsx';
import BlogPost from './pages/BlogPost.jsx';
import Categories from './pages/Categories.jsx';
import Brand from './pages/Brand.jsx';
import BrandGuidelines from './pages/BrandGuidelines.jsx';
import Career from './pages/Career.jsx';
import Catalog from './pages/Catalog.jsx';
import Category from './pages/Category.jsx';
import Contact from './pages/Contact.jsx';
import Home from './pages/Home.jsx';
import Home2 from './pages/Home2.jsx';
import Newsletter from './pages/Newsletter.jsx';
import NotFound from './pages/NotFound.jsx';
import ProfileLibrary from './pages/ProfileLibrary.jsx';
import PrivacyPolicy from './pages/PrivacyPolicy.jsx';
import Projects from './pages/Projects.jsx';
import ThankYou from './pages/ThankYou.jsx';
import { getArticleByPath } from './data/blog.js';
import { getCategoryByPath } from './data/categories.js';
import { REDIRECTS } from './data/redirects.js';
import { applySeo, loadBlogContent } from './lib/head.js';
import { usePath } from './router.jsx';

/**
 * index.html's Tag Manager and Meta Pixel snippets count the page the visitor
 * lands on; pages reached through in-site links never reload, so each of
 * those is reported here, once its title is in place.
 */
let lastTracked = window.location.pathname.replace(/\/+$/, '') || '/';
function trackPageView(path) {
  if (path === lastTracked) return;
  lastTracked = path;
  window.dataLayer?.push({ event: 'page_view', page_path: path, page_title: document.title });
  window.fbq?.('track', 'PageView');
}

/** Each page's title, description, canonical and social tags (lib/seo.js, loaded on demand). */
function useRouteSeo(path) {
  useEffect(() => {
    if (/^https?:/.test(path)) return undefined; // leaving for another site
    let live = true;
    import('./lib/seo.js')
      .then((m) => m.seoFor(path, loadBlogContent))
      .then((seo) => { if (live) applySeo(seo); })
      .catch(() => { if (live) applySeo(null); })
      .finally(() => { if (live) trackPageView(path); });
    return () => { live = false; };
  }, [path]);
}

/**
 * Old addresses that now live on another page; visitors are sent to the new
 * one. The server 301s these too, but clicks inside the app never reach it.
 */
const MOVED = {
  ...Object.fromEntries(REDIRECTS),
  // Acoustic Pods is hidden for now; its visitors go to Acoustic Solutions
  '/acoustic-pods.php': '/acoustic-solutions.php',
};

export default function App() {
  const requested = usePath();
  const path = MOVED[requested] ?? requested;
  useEffect(() => {
    const to = MOVED[requested];
    if (!to) return;
    // the India and Singapore pages live on their own sites
    if (/^https?:/.test(to)) window.location.replace(to);
    else window.history.replaceState({}, '', to + window.location.search + window.location.hash);
  }, [requested]);
  useRouteSeo(path);
  if (/^https?:/.test(path)) return null;
  if (path === '/') return <Home2 />;
  if (path === '/home-old') return <Home />;
  if (path === '/about') return <About />;
  // the old certificates page is now a section of About
  if (path === '/certificates.php') return <About section="certificates" />;
  if (path === '/contact') return <Contact />;
  if (path === '/thank-you') return <ThankYou />;
  if (path === '/privacy-policy') return <PrivacyPolicy />;
  if (path === '/brand-guidelines') return <BrandGuidelines />;
  if (path === '/categories') return <Categories />;
  if (path === '/download-profiles' || path.startsWith('/download-profiles/')) {
    const [brand, collection] = path.slice('/download-profiles/'.length).split('/');
    return <ProfileLibrary key={path} brand={brand || undefined} collection={collection} />;
  }
  if (path === '/career.php' || path === '/careers') return <Career />;
  if (path === '/newsletter.php' || path === '/newsletter') return <Newsletter />;
  if (path === '/projects') return <Projects key={path} />;
  if (path.startsWith('/projects/')) return <Projects key={path} slug={path.slice('/projects/'.length)} />;
  // the blog keeps the old site's URLs: /blogs.php and /<article>.php
  if (path === '/blogs.php' || path === '/blog') return <Blog key={window.location.search} />;
  if (path.endsWith('.php')) {
    const category = getCategoryByPath(path);
    if (category) return <Category key={path} category={category} />;
    const article = getArticleByPath(decodeURI(path));
    if (article) return <BlogPost key={path} article={article} />;
  }
  if (path.startsWith('/brands/')) return <Brand key={path} slug={path.slice('/brands/'.length)} />;
  if (path.startsWith('/catalogs/')) return <Catalog key={path} slug={path.slice('/catalogs/'.length)} />;
  return <NotFound />;
}
