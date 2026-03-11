/* eslint-disable @next/next/no-img-element */

const v = (px: number) => `calc(${px} * var(--v-scale, 100vw / 1728))`;

// Logo (mask + texture — same technique as Navbar)
const imgLogoMask = "/figma/710354d0-679a-49c1-a76d-7673ad03a1fb.svg";
const imgLogoTexture = "/figma/037d626d-1afb-446a-b493-c49449d3871f.svg";
// Contact icons
const imgEmail = "/figma/8d7e04a3-b296-4cc0-9286-3284d7e47266.svg";
const imgWhatsapp = "/figma/722efecc-78b5-4043-8862-a137df80d78c.svg";
const imgPhone = "/figma/861f3f2e-6655-4714-a6a9-4a5b306ca82b.svg";
const imgUserInput = "/figma/a99881ce-7961-4f0a-9330-a3a9b52075bb.svg";

const locations = ["Lagos", "Abuja", "Benin", "Ibadan", "Kaduna", "Portharcourt"];
const company = ["About Us", "Our Impact", "Careers", "Leadership"];
const compliance = ["Terms and Conditions", "Privacy Policy", "Cookies Policy", "Whistle Blowing Policy"];

export default function Footer() {
  return (
    <footer
      className="w-full overflow-hidden box-border bg-[#f9f9f9] px-5 lg:px-[var(--f-px)]"
      style={{ "--f-px": v(88) } as React.CSSProperties}
    >
      {/* ── Newsletter row ── */}
      <div
        className="flex flex-col lg:flex-row items-start lg:items-center justify-between py-10 lg:py-[var(--n-py)] gap-6 lg:gap-0"
        style={{ "--n-py": v(70) } as React.CSSProperties}
      >
        {/* Heading */}
        <p
          className="font-bold text-[#333] text-[24px] lg:text-[var(--h-fs)] leading-tight w-full lg:w-[var(--h-w)] m-0 text-center lg:text-left"
          style={{
            fontFamily: "Satoshi, sans-serif",
            "--h-fs": v(28),
            "--h-w": v(352),
          } as React.CSSProperties}
        >
          Join our newsletter to keep up to date with us!
        </p>

        {/* Email field + Subscribe */}
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-[var(--e-gap)] items-stretch lg:items-start shrink-0 w-full lg:w-auto" style={{ "--e-gap": v(8.805) } as React.CSSProperties}>
          {/* Input */}
          <div
            className="flex items-center box-border w-full lg:w-[var(--i-w)] rounded-full lg:rounded-[var(--i-rad)] px-6 lg:px-[var(--i-px)] py-4 lg:py-[var(--i-py)] gap-3 lg:gap-[var(--i-gap)]"
            style={{
              border: "1px solid rgba(51,51,51,0.2)",
              "--i-w": v(396),
              "--i-rad": v(110),
              "--i-px": v(26.4),
              "--i-py": v(15.4),
              "--i-gap": v(11),
            } as React.CSSProperties}
          >
            <img
              src={imgUserInput}
              alt=""
              className="w-5 h-5 lg:w-[var(--ic-s)] lg:h-[var(--ic-s)] shrink-0 block"
              style={{ "--ic-s": v(22) } as React.CSSProperties}
            />
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-transparent border-none outline-none text-[14px] lg:text-[var(--in-fs)] text-[rgba(51,51,51,0.7)] min-w-0"
              style={{
                fontFamily: "Satoshi, sans-serif",
                fontWeight: 400,
                "--in-fs": v(15.4),
              } as React.CSSProperties}
            />
          </div>
          {/* Subscribe button */}
          <div
            className="bg-[#ff9100] cursor-pointer shrink-0 flex items-center justify-center rounded-full lg:rounded-[var(--btn-rad)] px-6 lg:px-[var(--btn-px)] py-4 lg:py-[var(--btn-py)] w-full lg:w-auto mt-2 lg:mt-0"
            style={{
              "--btn-rad": v(110),
              "--btn-px": v(30.8),
              "--btn-py": v(15.4),
            } as React.CSSProperties}
          >
            <p
              className="font-medium m-0 whitespace-nowrap text-[16px] lg:text-[var(--btn-fs)] leading-[22px] lg:leading-[var(--btn-lh)]"
              style={{
                fontFamily: "Satoshi, sans-serif",
                color: "white",
                "--btn-fs": v(16),
                "--btn-lh": v(22),
              } as React.CSSProperties}
            >
              Subscribe
            </p>
          </div>
        </div>
      </div>

      {/* ── Divider 1 ── */}
      <div style={{ width: "100%", height: "1px", backgroundColor: "rgba(51,51,51,0.1)" }} />

      {/* ── Logo + Links ── */}
      <div
        className="flex flex-col lg:flex-row items-start justify-between py-10 lg:py-[var(--links-py)] gap-10 lg:gap-0"
        style={{ "--links-py": v(40) } as React.CSSProperties}
      >
        {/* Logo + description */}
        <div className="flex flex-col shrink-0 gap-4 lg:gap-[var(--l-gap)]" style={{ "--l-gap": v(17.6) } as React.CSSProperties}>
          {/* Logo */}
          <div
            style={{
              width: v(150),
              height: v(48),
              position: "relative",
              overflow: "hidden",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                maskImage: `url('${imgLogoMask}')`,
                WebkitMaskImage: `url('${imgLogoMask}')`,
                maskSize: `${v(150)} ${v(48)}`,
                WebkitMaskSize: `${v(150)} ${v(48)}`,
                maskRepeat: "no-repeat",
                WebkitMaskRepeat: "no-repeat",
              }}
            >
              <img
                src={imgLogoTexture}
                alt="Tangerine General"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>
          </div>
          {/* Description */}
          <p
            className="font-normal text-[16px] lg:text-[var(--d-fs)] text-[rgba(51,51,51,0.8)] m-0 w-full lg:w-[var(--d-w)]"
            style={{
              fontFamily: "Satoshi, sans-serif",
              "--d-fs": v(18),
              "--d-w": v(429),
            } as React.CSSProperties}
          >
            General Insurance that helps you cover the big things and little
            things with a broad range of products and services built for your
            business and personal life.
          </p>
        </div>

        {/* Link columns */}
        <div className="flex flex-col lg:flex-row items-start shrink-0 gap-8 lg:gap-[var(--cols-gap)] w-full lg:w-auto" style={{ "--cols-gap": v(70.4) } as React.CSSProperties}>
          {/* Our Locations */}
          <div style={{ display: "flex", flexDirection: "column", gap: v(20) }}>
            <p
              className="text-[14px] lg:text-[var(--st-fs)]"
              style={{
                fontFamily: "Satoshi, sans-serif",
                fontWeight: 500,
                "--st-fs": v(16),
                color: "rgba(51,51,51,0.8)",
                margin: 0,
                whiteSpace: "nowrap",
              } as React.CSSProperties}
            >
              Our Locations
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: v(19.8) }}>
              {locations.map((loc) => (
                <a
                  key={loc}
                  href="#"
                  className="text-[14px] lg:text-[var(--lk-fs)]"
                  style={{
                    fontFamily: "Satoshi, sans-serif",
                    fontWeight: 400,
                    "--lk-fs": v(18),
                    color: "#333",
                    textDecoration: "none",
                    whiteSpace: "nowrap",
                  } as React.CSSProperties}
                >
                  {loc}
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div style={{ display: "flex", flexDirection: "column", gap: v(20) }}>
            <p
              className="text-[14px] lg:text-[var(--st-fs)]"
              style={{
                fontFamily: "Satoshi, sans-serif",
                fontWeight: 500,
                "--st-fs": v(16),
                color: "rgba(51,51,51,0.8)",
                margin: 0,
                whiteSpace: "nowrap",
              } as React.CSSProperties}
            >
              Company
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: v(19.8) }}>
              {company.map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-[14px] lg:text-[var(--lk-fs)]"
                  style={{
                    fontFamily: "Satoshi, sans-serif",
                    fontWeight: 400,
                    "--lk-fs": v(18),
                    color: "#333",
                    textDecoration: "none",
                    whiteSpace: "nowrap",
                  } as React.CSSProperties}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* Compliance */}
          <div style={{ display: "flex", flexDirection: "column", gap: v(20) }}>
            <p
              className="text-[14px] lg:text-[var(--st-fs)]"
              style={{
                fontFamily: "Satoshi, sans-serif",
                fontWeight: 500,
                "--st-fs": v(16),
                color: "rgba(51,51,51,0.8)",
                margin: 0,
                whiteSpace: "nowrap",
              } as React.CSSProperties}
            >
              Compliance
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: v(19.8) }}>
              {compliance.map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-[14px] lg:text-[var(--lk-fs)]"
                  style={{
                    fontFamily: "Satoshi, sans-serif",
                    fontWeight: 400,
                    "--lk-fs": v(18),
                    color: "#333",
                    textDecoration: "none",
                    whiteSpace: "nowrap",
                  } as React.CSSProperties}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Divider 2 ── */}
      <div style={{ width: "100%", height: "1px", backgroundColor: "rgba(51,51,51,0.1)" }} />

      {/* ── Bottom bar ── */}
      <div
        className="flex flex-col-reverse lg:flex-row items-start lg:items-center justify-between py-8 lg:pt-[var(--b-pt)] lg:pb-[var(--b-pb)] gap-6 lg:gap-0"
        style={{ "--b-pt": v(47.6), "--b-pb": v(50) } as React.CSSProperties}
      >
        {/* Copyright */}
        <p
          className="font-normal text-[14px] lg:text-[var(--c-fs)] text-[rgba(4,5,5,0.8)] m-0 whitespace-nowrap"
          style={{ fontFamily: "Satoshi, sans-serif", "--c-fs": v(15.4) } as React.CSSProperties}
        >
          © 2025 Tangerine Africa.
        </p>

        {/* Contact links */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4 lg:gap-[var(--c-gap)]" style={{ "--c-gap": v(20) } as React.CSSProperties}>
          {/* Email */}
          <a
            href="mailto:hello@tangerine.africa"
            style={{ display: "flex", gap: v(10), alignItems: "center", textDecoration: "none" }}
          >
            <img src={imgEmail} alt="" className="w-5 h-5 shrink-0 block" />
            <p
              className="text-[14px] lg:text-[var(--bk-fs)]"
              style={{
                fontFamily: "Satoshi, sans-serif",
                fontWeight: 400,
                "--bk-fs": v(16),
                color: "rgba(4,5,5,0.8)",
                margin: 0,
                whiteSpace: "nowrap",
              } as React.CSSProperties}
            >
              hello@tangerine.africa
            </p>
          </a>
          {/* WhatsApp */}
          <a
            href="https://wa.me/2349139330003"
            style={{ display: "flex", gap: v(10), alignItems: "center", textDecoration: "none" }}
          >
            <img src={imgWhatsapp} alt="" className="w-5 h-5 shrink-0 block" />
            <p
              className="text-[14px] lg:text-[var(--bk-fs)]"
              style={{
                fontFamily: "Satoshi, sans-serif",
                fontWeight: 400,
                "--bk-fs": v(16),
                color: "rgba(4,5,5,0.8)",
                margin: 0,
                whiteSpace: "nowrap",
              } as React.CSSProperties}
            >
              +2349139330003
            </p>
          </a>
          {/* Phone */}
          <a
            href="tel:02-018883828"
            style={{ display: "flex", gap: v(10), alignItems: "center", textDecoration: "none" }}
          >
            <img src={imgPhone} alt="" className="w-5 h-5 shrink-0 block" />
            <p
              className="text-[14px] lg:text-[var(--bk-fs)]"
              style={{
                fontFamily: "Satoshi, sans-serif",
                fontWeight: 400,
                "--bk-fs": v(16),
                color: "rgba(4,5,5,0.8)",
                margin: 0,
                whiteSpace: "nowrap",
              } as React.CSSProperties}
            >
              02-018883828
            </p>
          </a>
        </div>
      </div>
    </footer>
  );
}
