import { Arrow, SiteFooter, SiteHeader } from '../components/Home2Chrome.jsx';
import { Link } from '../router.jsx';
import '../styles/home2.css';

/** Any address that is not a page; the server sends it with a 404 status. */
export default function NotFound() {
  return (
    <div className="home2 thanks-page">
      <SiteHeader onHome={false} active="" />
      <section className="thanks-hero">
        <img src="/images/about-us/about-hero-bg.webp" alt="" aria-hidden="true" />
        <div className="wrap">
          <h1>Page Not Found</h1>
          <p>This page may have moved or is no longer available.</p>
          <div className="thanks-actions">
            <Link to="/categories" className="btn-primary">Browse Categories <Arrow size={14} /></Link>
            <Link to="/" className="btn-ghost">Go to Home</Link>
          </div>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
