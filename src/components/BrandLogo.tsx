import logo from "../assets/lintsyPets_LP_logo_transparent.png";

export function BrandLogo() {
  return (
    <>
      <img className="brand-logo-img" src={logo} alt="" aria-hidden="true" />
      <span>LintsyPets</span>
    </>
  );
}
