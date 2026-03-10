"use client";

/* eslint-disable @next/next/no-img-element */

const logoMask =
  "https://www.figma.com/api/mcp/asset/d34d6f6c-21ef-4d2b-9031-24de73c2ad13";
const logoImg =
  "https://www.figma.com/api/mcp/asset/9cbb31db-884a-4608-adb0-9ce0f43364fa";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-[67px] py-6 w-full">
      {/* Logo */}
      <div className="h-12 w-[150px] relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            maskImage: `url('${logoMask}')`,
            WebkitMaskImage: `url('${logoMask}')`,
            maskSize: "150px 48px",
            WebkitMaskSize: "150px 48px",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
          }}
        >
          <img src={logoImg} alt="Tangerine General" className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Nav Links */}
      <div className="flex items-center gap-7 text-[15px] font-medium text-[#333]">
        <a href="#" className="hover:text-orange">About Us</a>
        <a href="#" className="flex items-center gap-1 hover:text-orange">
          Corporate plans
          <svg width="10" height="5" viewBox="0 0 10 5" fill="none"><path d="M1 1l4 3 4-3" stroke="currentColor" strokeWidth="1.5" /></svg>
        </a>
        <a href="#" className="flex items-center gap-1 hover:text-orange">
          Retail plans
          <svg width="10" height="5" viewBox="0 0 10 5" fill="none"><path d="M1 1l4 3 4-3" stroke="currentColor" strokeWidth="1.5" /></svg>
        </a>
        <a href="#" className="hover:text-orange">Investors</a>
        <a href="#" className="hover:text-orange">Claims</a>
        <a href="#" className="hover:text-orange">Contact us</a>
      </div>

      {/* CTA Buttons */}
      <div className="flex items-center gap-3">
        <button className="px-6 py-3 rounded-full border border-[#333]/20 text-[15px] font-medium text-[#333] hover:bg-gray-50 transition-colors">
          Login
        </button>
        <button className="px-6 py-3 rounded-full text-[15px] font-medium text-white bg-[#ff9100] hover:bg-[#e68200] transition-colors">
          Get a Quote
        </button>
      </div>
    </nav>
  );
}
