"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";

// Scales from Figma's 1728px canvas → proportional vw, with a sensible min/max
const v = (px: number) =>
  `clamp(${Math.round(px * 0.55)}px, ${((px / 1728) * 100).toFixed(3)}vw, ${Math.round(px * 1.1)}px)`;

const logoMask =
  "/figma/b0320d0d-9758-4ba0-92ac-868b06eb2eb9.svg";
const logoImg =
  "/figma/6c5d77a0-1045-489e-aef2-b8c0ac9be164.svg";
const chevron =
  "/figma/29bc3c38-8722-4ea4-b3cf-3fb485220dc3.svg";

const links = [
  { label: "About Us" },
  { label: "Corporate plans", hasChevron: true },
  { label: "Retail plans", hasChevron: true },
  { label: "Investors" },
  { label: "Contact" },
  { label: "Blog" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      className="relative flex items-center justify-between w-full px-5 pt-5 lg:p-[var(--nav-padding)]"
      style={{ "--nav-padding": `${v(24)} ${v(67)} 0` } as React.CSSProperties}
    >
      {/* Logo */}
      <a href="#" aria-label="Tangerine General Insurance home">
        <div
          className="relative overflow-hidden flex-shrink-0"
          style={{ width: v(150), height: v(48) }}
        >
          <div
            className="absolute inset-0"
            style={{
              maskImage: `url('${logoMask}')`,
              WebkitMaskImage: `url('${logoMask}')`,
              maskSize: "100% 100%",
              WebkitMaskSize: "100% 100%",
              maskRepeat: "no-repeat",
              WebkitMaskRepeat: "no-repeat",
            }}
          >
            <img src={logoImg} alt="Tangerine General" className="w-full h-full object-cover" />
          </div>
        </div>
      </a>

      {/* ── Desktop nav links (hidden below lg) ── */}
      <div className="hidden lg:flex items-center" style={{ gap: v(28) }}>
        {links.map((link) => (
          <a
            key={link.label}
            href="#"
            className="flex items-center whitespace-nowrap text-[rgba(51,51,51,0.8)] hover:text-[#333] transition-colors"
            style={{
              fontFamily: "Satoshi, sans-serif",
              fontWeight: 500,
              fontSize: v(18),
              letterSpacing: "-0.02em",
              gap: v(4),
            }}
          >
            {link.label}
            {link.hasChevron && (
              <img src={chevron} alt="" style={{ width: v(10), height: v(5), flexShrink: 0 }} />
            )}
          </a>
        ))}
      </div>

      {/* ── Desktop CTA (hidden below lg) ── */}
      <button
        className="hidden lg:flex relative overflow-hidden items-center justify-center flex-shrink-0"
        style={{
          padding: `${v(16)} ${v(22)}`,
          borderRadius: v(29),
          background: "#ff9100",
          fontFamily: "Satoshi, sans-serif",
          fontWeight: 500,
          fontSize: v(18),
          letterSpacing: "-0.02em",
          whiteSpace: "nowrap",
          cursor: "pointer",
          border: "none",
        }}
      >
        <span
          style={{
            backgroundImage:
              "linear-gradient(180.5deg, rgb(255,255,255) 20.5%, rgba(255,255,255,0.7) 118.5%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            position: "relative",
            zIndex: 10,
          }}
        >
          Get Started
        </span>
        <div
          className="absolute inset-0 pointer-events-none rounded-[inherit]"
          style={{ boxShadow: "inset 1.4px 2.3px 2.4px 0px rgba(255,255,255,0.2)" }}
        />
      </button>

      {/* ── Mobile hamburger (visible below lg) ── */}
      <button
        className="lg:hidden flex flex-col justify-center gap-[5px] p-2 cursor-pointer bg-transparent border-none"
        onClick={() => setMenuOpen((o) => !o)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        <span
          className="block w-6 h-0.5 bg-[#333] rounded-full transition-all duration-200"
          style={{ transform: menuOpen ? "rotate(45deg) translate(3.5px, 3.5px)" : undefined }}
        />
        <span
          className="block w-6 h-0.5 bg-[#333] rounded-full transition-all duration-200"
          style={{ opacity: menuOpen ? 0 : 1 }}
        />
        <span
          className="block w-6 h-0.5 bg-[#333] rounded-full transition-all duration-200"
          style={{ transform: menuOpen ? "rotate(-45deg) translate(3.5px, -3.5px)" : undefined }}
        />
      </button>

      {/* ── Mobile dropdown menu ── */}
      {menuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 z-50 bg-white shadow-xl rounded-b-2xl px-6 py-5 flex flex-col gap-4">
          {links.map((link) => (
            <a
              key={link.label}
              href="#"
              className="flex items-center gap-1.5 text-[16px] font-medium text-[rgba(51,51,51,0.8)] hover:text-[#333] transition-colors"
              style={{ fontFamily: "Satoshi, sans-serif", letterSpacing: "-0.02em" }}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
              {link.hasChevron && (
                <img src={chevron} alt="" className="w-2.5 h-[5px]" />
              )}
            </a>
          ))}
          <button
            className="mt-1 relative overflow-hidden flex items-center justify-center px-5 py-3 rounded-[29px] text-[16px] font-medium border-none cursor-pointer"
            style={{ background: "#ff9100", fontFamily: "Satoshi, sans-serif" }}
            onClick={() => setMenuOpen(false)}
          >
            <span
              style={{
                backgroundImage:
                  "linear-gradient(180.5deg, rgb(255,255,255) 20.5%, rgba(255,255,255,0.7) 118.5%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Get Started
            </span>
          </button>
        </div>
      )}
    </nav>
  );
}

