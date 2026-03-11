"use client";
/* eslint-disable @next/next/no-img-element */
import { motion, Variants } from "framer-motion";

const v = (px: number) => `calc(${px} * var(--v-scale, 100vw / 1728))`;

// Badge medal pieces
const imgMedalMain = "/figma/c915e005-06dd-4a54-926a-33636dea2219.png";
// Avatars
const imgAvatar1 = "/figma/f0151f23-37e6-435d-bd75-3d41f7b808c6.png";
const imgAvatar2 = "/figma/22488a8c-a83c-4e5f-b986-52773c7dd805.png";
const imgAvatar3 = "/figma/00e194e8-feea-4303-89fb-5eb27e2aeb6f.png";
const imgAvatar4 = "/figma/b2dacdd3-ecfe-4fa5-9cbd-7e98ec4412e5.jpg";
// Phone mockup panel
const imgBlob = "/figma/50d2e352-8586-4e0b-92e2-08e638ce6e1b.svg";

const avatars = [
  { src: imgAvatar1, bg: "#ffe7cc" },
  { src: imgAvatar2, bg: "#d4afbd" },
  { src: imgAvatar3, bg: "#d4afbd" },
  { src: imgAvatar4, bg: "#d4afbd" },
];

export default function WhoBenefits() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };
  const leftVariants: Variants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: "easeOut" } },
  };
  const rightVariants: Variants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: "easeOut" } },
  };

  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="bg-white overflow-hidden flex flex-col lg:flex-row items-center gap-12 lg:gap-[var(--sec-gap)] p-5 py-12 lg:p-[var(--sec-p)]"
      style={{
        "--sec-gap": v(190),
        "--sec-p": `${v(120)} ${v(78)}`,
      } as React.CSSProperties}
    >
      {/* ── Left: text content ── */}
      <motion.div
        variants={leftVariants}
        className="flex flex-col gap-10 lg:gap-[var(--text-gap)] w-full lg:w-[var(--text-w)] shrink-0"
        style={{ "--text-gap": v(80), "--text-w": v(620) } as React.CSSProperties}
      >
        {/* Heading block */}
        <div className="flex flex-col gap-6 lg:gap-[var(--h-gap)]" style={{ "--h-gap": v(40) } as React.CSSProperties}>
          {/* "Our Plans" badge */}
          <div
            className="inline-flex items-center gap-2 lg:gap-[var(--b-gap)] bg-[rgba(255,145,0,0.18)] rounded-full px-4 py-2 lg:px-[var(--b-px)] lg:py-[var(--b-py)] self-start"
            style={{
              border: "1.5px dashed rgba(51,51,51,0.1)",
              "--b-gap": v(8),
              "--b-px": v(15),
              "--b-py": v(6)
            } as React.CSSProperties}
          >
            <img src={imgMedalMain} alt="" className="w-6 h-6 lg:w-[var(--icon-s)] lg:h-[var(--icon-s)]" style={{ "--icon-s": v(32) } as React.CSSProperties} />
            <span
              className="text-[14px] lg:text-[var(--b-fs)] text-[rgba(51,51,51,0.8)] tracking-[-0.32px] whitespace-nowrap"
              style={{ fontFamily: "'Satoshi', sans-serif", "--b-fs": v(16) } as React.CSSProperties}
            >
              Our Plans
            </span>
          </div>

          {/* Heading + description */}
          <div className="flex flex-col gap-4 lg:gap-[var(--desc-gap)]" style={{ "--desc-gap": v(22) } as React.CSSProperties}>
            <h2
              className="font-bold text-[#333] text-[32px] leading-tight lg:text-[var(--h-fs)] lg:leading-[1.2] tracking-tight lg:tracking-[-0.96px] m-0"
              style={{ fontFamily: "'Satoshi', sans-serif", "--h-fs": v(48) } as React.CSSProperties}
            >
              Who benefits when you buy Tangerine Insurance?
            </h2>
            <p
              className="text-[16px] leading-[24px] lg:text-[var(--p-fs)] lg:leading-[var(--p-lh)] text-[rgba(51,51,51,0.8)] tracking-[-0.44px] m-0"
              style={{ fontFamily: "'Satoshi', sans-serif", "--p-fs": v(22), "--p-lh": v(26) } as React.CSSProperties}
            >
              Despite unforeseen circumstances, be sure of the right cover for
              you, your loved ones and all that is valuable to you. With the
              right plan, ease the effect of loss or damage to your possessions.
            </p>
          </div>
        </div>

        {/* CTA + social proof */}
        <div className="flex flex-col gap-6 lg:gap-[var(--cta-gap)]" style={{ "--cta-gap": v(20) } as React.CSSProperties}>
          {/* Orange gradient button */}
          <button
            className="inline-flex self-start items-center justify-center p-4 px-6 lg:p-[var(--btn-p)] rounded-full lg:rounded-[var(--btn-rad)] w-full lg:w-auto cursor-pointer"
            style={{
              border: "1.6px solid rgba(51,51,51,0.1)",
              background:
                "radial-gradient(ellipse 84px 290px at 50% -333%, #ffffff 0%, #FFE4BF 25%, #FFC880 50%, #FFBA60 62.5%, #FFAD40 75%, #FF9F20 87.5%, #FF9100 100%)",
              boxShadow:
                "0px 2px 8px 0px rgba(79,79,79,0.1), inset 0px -4px 17px 0px rgba(255,255,255,0.25)",
              "--btn-p": `${v(20)} ${v(24)}`,
              "--btn-rad": v(40),
            } as React.CSSProperties}
          >
            <span
              className="font-medium text-[16px] lg:text-[var(--btn-fs)] tracking-[-0.4px] whitespace-nowrap pl-0 lg:pl-[var(--btn-pl)]"
              style={{ fontFamily: "'Satoshi', sans-serif", color: "rgba(255,255,255,0.9)", "--btn-fs": v(20), "--btn-pl": v(7) } as React.CSSProperties}
            >
              Make A Claim Now
            </span>
          </button>

          {/* Avatars + trust text */}
          <div className="flex items-center justify-center lg:justify-start w-full gap-3 lg:gap-[var(--av-gap)]" style={{ "--av-gap": v(14) } as React.CSSProperties}>
            {/* Overlapping avatars */}
            <div style={{ display: "flex", alignItems: "center", paddingRight: v(6), "--av-s": v(32) } as React.CSSProperties}>
              {avatars.map((av, i) => (
                <div
                  key={i}
                  className="w-8 h-8 lg:w-[var(--av-s)] lg:h-[var(--av-s)]"
                  style={{
                    borderRadius: "50%",
                    border: "1.5px solid white",
                    backgroundColor: av.bg,
                    overflow: "hidden",
                    marginRight: v(-6),
                    flexShrink: 0,
                    position: "relative",
                    zIndex: avatars.length - i,
                  }}
                >
                  <img
                    src={av.src}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
              {/* +1M badge */}
              <div
                className="w-8 h-8 lg:w-[var(--av-s)] lg:h-[var(--av-s)]"
                style={{
                  borderRadius: "50%",
                  border: "1.5px solid white",
                  backgroundColor: "#ffece5",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  marginRight: v(-6),
                  position: "relative",
                  zIndex: 0,
                }}
              >
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: v(12),
                    fontWeight: 600,
                    color: "#101928",
                    lineHeight: "18px",
                  }}
                >
                  +1M
                </span>
              </div>
            </div>

            <p
              className="text-[14px] lg:text-[var(--tr-fs)] whitespace-nowrap m-0 text-[rgba(51,51,51,0.8)] leading-normal lg:leading-[var(--tr-lh)]"
              style={{
                fontFamily: "'Satoshi', sans-serif",
                "--tr-fs": v(18),
                "--tr-lh": v(26),
                letterSpacing: "-0.36px",
              } as React.CSSProperties}
            >
              Trusted By +1M Policyholders
            </p>
          </div>
        </div>
      </motion.div>

      {/* ── Right: phone mockup panel ── */}
      <motion.div
        variants={rightVariants}
        className="shrink-0 overflow-hidden relative bg-[#fff8e6] border-[1.5px] border-solid border-[rgba(255,255,255,0.4)] lg:border-[length:var(--mockup-b)] w-full max-w-[400px] lg:max-w-none lg:w-[var(--mockup-s)] aspect-square lg:h-[var(--mockup-s)] rounded-3xl lg:rounded-[var(--mockup-r)] self-center"
        style={{
          "--mockup-s": v(762),
          "--mockup-r": v(40),
          "--mockup-b": v(3.6),
        } as React.CSSProperties}
      >
        {/* Orange blob */}
        <img
          src={imgBlob}
          alt=""
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: v(680),
            height: v(680),
            filter: "blur(6px)",
            pointerEvents: "none",
          }}
        />

        {/* Hand + phone mockup as single exported asset */}
        <img
          src="/Artboard.png"
          alt="Phone mockup"
          style={{
            position: "absolute",
            top: "8.53%",
            right: "25.51%",
            bottom: 0,
            left: "22.83%",
            width: "51.66%",
            height: "91.47%",
            objectFit: "contain",
            objectPosition: "center bottom",
          }}
        />
      </motion.div>
    </motion.section>
  );
}
