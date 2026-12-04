import Link from "next/link";
import { INSTAGRAM_URL } from "@/lib/site";
import Year from "./Year";

export default function Footer() {
  return (
    <footer className="border-t border-line px-gutter pt-10 pb-8 text-center">
      <p className="mb-3.5 font-bold tracking-[0.04em]">Akateeminen yhteiskunta ry</p>
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener"
        aria-label="Akateeminen yhteiskunta Instagramissa"
        className="inline-flex size-11 items-center justify-center rounded-full border border-line transition-colors duration-300 hover:border-fg hover:bg-fg hover:text-bg"
      >
        <svg
          viewBox="0 0 24 24"
          width="22"
          height="22"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
        </svg>
      </a>
      <p className="mt-5 text-[0.8rem] text-muted">
        © <Year /> Akateeminen yhteiskunta ry
        <span aria-hidden="true"> · </span>
        <Link
          href="/tietosuojaseloste"
          className="border-b border-transparent no-underline transition-colors duration-300 hover:border-muted hover:text-fg"
        >
          Tietosuojaseloste
        </Link>
      </p>
    </footer>
  );
}
