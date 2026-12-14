export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} Bella Flower Shop</p>
        <ul className="social">
          <li><a href="#" aria-label="Bella on Instagram">Instagram</a></li>
          <li><a href="#" aria-label="Bella on Facebook">Facebook</a></li>
        </ul>
      </div>
    </footer>
  );
}
