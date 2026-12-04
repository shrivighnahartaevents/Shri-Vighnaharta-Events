import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo main.png";
import { siteConfig } from "@/data/site-config";

export function Flourish({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <path d="M20 5c-2 6-7 8-7 14 0 3 2 6 7 8 5-2 7-5 7-8 0-6-5-8-7-14Z" />
      <path d="M20 29C8 29 4 23 5 15c7 0 10 5 15 14Zm0 0c12 0 16-6 15-14-7 0-10 5-15 14ZM12 32c3 3 6 3 8 1 2 2 5 2 8-1M20 13v13" />
    </svg>
  );
}

export function Brand() {
  return (
    <Link to="/" className="brand" aria-label={siteConfig.name}>
      <img className="brand-logo" src={logo} alt="" width={108} height={72} />
    </Link>
  );
}
