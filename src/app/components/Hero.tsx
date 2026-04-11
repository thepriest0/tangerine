"use client";
/* eslint-disable @next/next/no-img-element */
import type React from "react";
import { motion, Variants } from "framer-motion";

// â”€â”€ Helper: converts Figma px (designed at 1728px viewport) â†’ vw â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const v = (px: number) => `${((px / 1728) * 100).toFixed(3)}vw`;

// â”€â”€ Assets â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const imgStoneTexture =
  "/figma/ed20dfdf-deb5-47e9-a90c-ed6cae8265d0.jpg";
// Blob: Vector4 = mask shape, Vector5 = orange fill inside mask
const imgBlobMask =
  "/figma/2706dafa-de25-4714-89e4-22da9460bf05.svg";
const imgBlobFill =
  "/figma/075da235-4089-44be-a81e-d28958650b00.png";
const imgPeople =
  "/figma/ac50ab9f-81ea-4dc9-938f-9361af5e4e18.png";
const imgArrows =
  "/figma/1ffd74b9-671f-467f-b671-854643813878.svg";
const imgCompass =
  "/figma/228b277c-273f-4ef7-acbc-cabba3e8a8d4.svg";
// Medal-star icon vectors
const imgMedalV =
  "/figma/e82888a0-eea2-4342-b457-0cb05c48922a.png";
const imgMedalV1 =
  "/figma/75fd1b43-54ac-4fa5-aaa8-094a488cd6aa.svg";
const imgMedalV2 =
  "/figma/14212318-f6d2-49cd-9c05-aa663032d284.svg";
const imgMedalV3 =
  "/figma/a3149add-d526-4c2c-9906-8bd29a4beea3.svg";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemUpVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
};

const badgeVariants: Variants = {
  hidden: { opacity: 0, y: -20, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 300, damping: 20 } },
};

const imageVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95, y: 40 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 200, damping: 30, delay: 0.4 }
  },
};

export default function Hero() {
  return (
    <section style={{ width: "100%", overflow: "hidden", display: "flex", flexDirection: "column", alignItems: "center" }}>
      {/* â”€â”€ Cream Hero Card â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <div
        className="relative overflow-hidden bg-[#f8eed3] w-[calc(100%-32px)] mx-4 rounded-3xl h-auto pb-0 lg:w-[calc(100%-var(--tw-hero-mx))] lg:mx-[var(--tw-hero-m)] lg:rounded-[var(--tw-hero-rad)] lg:h-[var(--tw-hero-h)]"
        style={{
          "--tw-hero-rad": v(40),
          "--tw-hero-m": v(67),
          "--tw-hero-mx": v(134),
          "--tw-hero-h": v(1291),
        } as React.CSSProperties}
      >
        {/* Stone texture */}
        <img
          src={imgStoneTexture}
          alt=""
          style={{
            position: "absolute", inset: 0, width: "100%", height: "100%",
            objectFit: "cover", opacity: 0.2,
            mixBlendMode: "multiply" as React.CSSProperties["mixBlendMode"],
            pointerEvents: "none",
          }}
        />

        {/* Content goes here in DOM order... */}

        {/* â”€â”€ Content â€” z:10 (ABOVE blob) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="relative lg:absolute left-0 lg:left-1/2 lg:-translate-x-1/2 top-0 lg:top-[var(--content-top)] flex flex-col items-center gap-8 lg:gap-[var(--content-gap)] z-10 pt-10 lg:pt-0 px-4 lg:px-0 w-full"
          style={{
            "--content-top": v(88),
            "--content-gap": v(44),
          } as React.CSSProperties}
        >
          <div className="flex flex-col items-center gap-6 lg:gap-[var(--inner-gap)]" style={{ "--inner-gap": v(24) } as React.CSSProperties}>
            {/* "Trusted by Nigerians" badge */}
            <motion.div
              variants={badgeVariants}
              className="flex items-center justify-center gap-2 lg:gap-[var(--b-gap)] px-4 py-2 lg:px-[var(--b-px)] lg:py-[var(--b-py)] rounded-full lg:rounded-[var(--b-rad)] bg-[rgba(255,255,255,0.2)]"
              style={{
                border: "1.5px dashed rgba(51,51,51,0.1)",
                "--b-gap": v(8),
                "--b-px": v(15),
                "--b-py": v(6),
                "--b-rad": v(32),
              } as React.CSSProperties}
            >
              <div className="relative shrink-0 w-6 h-6 lg:w-[var(--icon-s)] lg:h-[var(--icon-s)]" style={{ "--icon-s": v(32) } as React.CSSProperties}>
                <img src={imgMedalV} alt="" style={{ position: "absolute", top: "24.21%", left: "37.16%", width: "27.77%", height: "27.28%" }} />
                <img src={imgMedalV1} alt="" style={{ position: "absolute", top: "9.33%", left: "20%", width: "57.83%", height: "34.84%", mixBlendMode: "plus-lighter" as React.CSSProperties["mixBlendMode"] }} />
                <img src={imgMedalV2} alt="" style={{ position: "absolute", top: "53.83%", left: "50.33%", width: "41.61%", height: "36.45%" }} />
                <img src={imgMedalV3} alt="" style={{ position: "absolute", top: "52.67%", left: "8.08%", width: "41.92%", height: "38.02%" }} />
              </div>
              <p className="font-normal text-[14px] lg:text-[var(--b-fs)] tracking-[-0.02em] whitespace-nowrap text-[rgba(51,51,51,0.8)] m-0" style={{ fontFamily: "Satoshi, sans-serif", "--b-fs": v(16) } as React.CSSProperties}>
                Trusted by Nigerians since 1951
              </p>
            </motion.div>

            {/* Heading */}
            <motion.p variants={itemUpVariants} className="text-center w-full lg:w-[var(--heading-w)] text-[40px] leading-[48px] lg:text-[var(--heading-size)] lg:leading-[var(--heading-lh)] tracking-[-1.2px] text-[#333] m-0" style={{ "--heading-w": v(1197), "--heading-size": v(60), "--heading-lh": v(68) } as React.CSSProperties}>
              <span style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 700 }}>Protecting What Matters Most With </span>
              <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic", fontWeight: 400 }}>Insurance</span>
              <span style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 700 }}>{" "}That Moves You Forward</span>
            </motion.p>

            {/* Subtitle */}
            <motion.p variants={itemUpVariants} className="text-center w-full lg:w-[var(--sub-w)] text-[16px] leading-[24px] lg:text-[var(--sub-size)] lg:leading-[var(--sub-lh)] tracking-[-0.44px] text-[rgba(51,51,51,0.8)] m-0 font-normal" style={{ fontFamily: "Satoshi, sans-serif", "--sub-w": v(899), "--sub-size": v(22), "--sub-lh": v(26) } as React.CSSProperties}>
              For over 70 years, we&apos;ve protected homes, businesses, and dreams. Get reliable, flexible coverage from your car to your home to your business. Fast claims, human support, no hidden fees
            </motion.p>
          </div>

          {/* CTA Buttons */}
          <motion.div variants={itemUpVariants} className="flex flex-col lg:flex-row items-center gap-4 lg:gap-[var(--cta-gap)]" style={{ "--cta-gap": v(24) } as React.CSSProperties}>
            {/* Primary â€” orange gradient */}
            <button
              className="relative flex items-center gap-1 lg:gap-[var(--btn-gap)] p-4 px-6 lg:p-[var(--btn-p)] rounded-full lg:rounded-[var(--btn-rad)] overflow-hidden cursor-pointer w-full lg:w-auto justify-center"
              style={{
                "--btn-gap": v(2), "--btn-p": `${v(20)} ${v(24)}`, "--btn-rad": v(40),
                border: "1.6px solid rgba(255,255,255,0.2)",
                backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 326 67' preserveAspectRatio='none' xmlns='http://www.w3.org/2000/svg'><rect width='100%25' height='100%25' fill='url(%23g)'/><defs><radialGradient id='g' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(-1.0421e-13 26.802 -136.87 -1.2581e-12 163 -223.1)'><stop stop-color='%23fff' offset='0'/><stop stop-color='%23ffe4bf' offset='.25'/><stop stop-color='%23ffc880' offset='.5'/><stop stop-color='%23ffba60' offset='.625'/><stop stop-color='%23ffad40' offset='.75'/><stop stop-color='%23ff9f20' offset='.875'/><stop stop-color='%23ff9100' offset='1'/></radialGradient></defs></svg>\")",
                backgroundSize: "100% 100%",
                backgroundRepeat: "no-repeat",
                boxShadow: "0px 2px 10px 0px rgba(79,79,79,0.2)",
              } as React.CSSProperties}
            >
              <span className="text-[16px] lg:text-[var(--btn-fs)] pl-0 lg:pl-[var(--btn-pl)] whitespace-nowrap font-medium tracking-normal lg:tracking-[-0.4px]" style={{ fontFamily: "Satoshi, sans-serif", color: "rgba(255,255,255,0.9)", "--btn-fs": v(20), "--btn-pl": v(7) } as React.CSSProperties}>
                Get Covered in 60 Seconds
              </span>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: v(28), height: v(24), transform: "rotate(-90deg)", flexShrink: 0 }}>
                <div style={{ position: "relative", height: v(28), width: v(24), overflow: "hidden" }}>
                  <img src={imgArrows} alt="" style={{ position: "absolute", top: "38.32%", left: "20.82%", width: "58.36%", height: "33.35%" }} />
                </div>
              </div>
              <div style={{ position: "absolute", inset: 0, pointerEvents: "none", borderRadius: "inherit", boxShadow: "inset 0px -4px 17px 0px rgba(255,255,255,0.25)" }} />
            </button>

            {/* Secondary â€” white */}
            <button
              className="flex items-center gap-2 lg:gap-[var(--btn-gap)] p-4 px-6 lg:p-[var(--btn-p)] rounded-full lg:rounded-[var(--btn-rad)] bg-white cursor-pointer w-full lg:w-auto justify-center"
              style={{
                "--btn-gap": v(2), "--btn-p": `${v(20)} ${v(24)}`, "--btn-rad": v(32),
                border: "1.6px solid rgba(255,255,255,0.2)",
              } as React.CSSProperties}
            >
              <img src={imgCompass} alt="" className="w-5 h-5 lg:w-[var(--icon-s)] lg:h-[var(--icon-s)]" style={{ "--icon-s": v(20) } as React.CSSProperties} />
              <span className="text-[16px] lg:text-[var(--btn-fs)] pl-0 lg:pl-[var(--btn-pl)] text-[rgba(0,0,0,0.9)] whitespace-nowrap font-medium tracking-normal lg:tracking-[-0.4px]" style={{ fontFamily: "Satoshi, sans-serif", "--btn-fs": v(20), "--btn-pl": v(7) } as React.CSSProperties}>
                Explore your options
              </span>
            </button>
          </motion.div>
        </motion.div>

        {/* â”€â”€ Blob + People â€” z:1 (BEHIND content on desktop, BELOW content on mobile) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
        <motion.div
          variants={imageVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="max-lg:relative max-lg:w-[150%] max-lg:left-[50%] max-lg:-translate-x-[50%] max-lg:mt-4 max-lg:-mb-[42%] max-lg:aspect-[1892/1781] max-lg:h-auto overflow-hidden absolute top-[var(--blob-top)] left-1/2 -translate-x-1/2 z-[1] w-[var(--blob-w)] h-[var(--blob-h)]"
          style={{
            "--blob-w": v(1892),
            "--blob-h": v(1781),
            "--blob-top": v(491),
          } as React.CSSProperties}
        >
          {/* Blob fill inside mask */}
          <div
            className="absolute inset-0"
            style={{
              maskImage: `url('${imgBlobMask}')`,
              WebkitMaskImage: `url('${imgBlobMask}')`,
              maskSize: "100% 100%", WebkitMaskSize: "100% 100%",
              maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat",
            }}
          >
            <img
              src={imgBlobFill} alt=""
              style={{ position: "absolute", display: "block", top: "1.68%", left: "1.39%", width: "97.22%", height: "97.24%" }}
            />
          </div>
          {/* People photo */}
          <img
            src={imgPeople} alt="Happy customers"
            className="absolute object-cover pointer-events-none left-1/2 lg:-translate-x-[calc(50%+var(--people-tx))] max-lg:-translate-x-1/2 top-[10%] lg:top-[var(--people-top)] w-[80%] lg:w-[var(--people-w)] h-[60%] lg:h-[var(--people-h)]"
            style={{
              "--people-tx": v(23),
              "--people-top": v(93),
              "--people-w": v(1408),
              "--people-h": v(768),
            } as React.CSSProperties}
          />
        </motion.div>
      </div>
    </section>
  );
}

