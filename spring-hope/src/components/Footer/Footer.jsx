import './Footer.scss';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p>Springs Hope © {new Date().getFullYear()}</p>
        <div className="footer-links">
          <a href="/about">About</a>
          <a href="/our-impact">Our Impact</a>
          <a href="/contact">Contact</a>
        </div>
      </div>
    </footer>
  );
}
