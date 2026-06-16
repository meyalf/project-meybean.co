import { useNavigate } from "react-router-dom";

export default function Footer() {
  const nav = useNavigate();
  return (
    <footer className="footer">
      <div className="footer-col">
        <img src="/meybean-logo.png" alt="Meybean" className="footer-logo-img" />
        <p className="footer-tagline">Single origin · Small batch<br />Roasted with intention.</p>
        <p className="footer-copy">© 2024 Meybean.co</p>
      </div>
      <div className="footer-col">
        <h4>Navigate</h4>
        <ul>
          <li onClick={() => nav("/")}>Home</li>
          <li onClick={() => nav("/beans")}>Our beans</li>
          <li onClick={() => nav("/process")}>Process</li>
          <li onClick={() => nav("/story")}>Story</li>
          <li onClick={() => nav("/order")}>Order</li>
        </ul>
      </div>
      <div className="footer-col">
        <h4>Contact</h4>
        <ul>
          <li>WA: 0889 0578 7882</li>
          <li>meybean.co@gmail.com</li>
          <li>Jakarta, Indonesia</li>
        </ul>
      </div>
    </footer>
  );
}
