import { BrandLogo } from "./BrandLogo";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner page-shell">
        <a className="brand" href="#home" aria-label="LintsyPets home">
          <BrandLogo />
        </a>
        <small>LintsyPets | &copy; All Rights Reserved</small>
      </div>
    </footer>
  );
}
