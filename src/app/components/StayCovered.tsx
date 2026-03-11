"use client";
/* eslint-disable @next/next/no-img-element */
import { motion, Variants } from "framer-motion";

const v = (px: number) => `calc(${px} * var(--v-scale, 100vw / 1728))`;

// Background pattern for the CTA card
const imgMaskGroup = "/figma/71883b61-81e5-4369-b2be-a55fa16ffc5a.svg";
// Arrow icons inside each button (↗)
const imgArrowRenew = "/figma/b28b918e-ed3b-4af5-a39f-0a057ab34cd1.svg";
const imgArrowVerify = "/figma/90bf48cf-e8f0-466d-a0da-73a3b47b5f95.svg";

export default function StayCovered() {
  const containerVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut", when: "beforeChildren", staggerChildren: 0.15 } },
  };
  const textVariants: Variants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } },
  };
  const btnGroupVariants: Variants = {
    hidden: { opacity: 0, x: 30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } },
  };

  return (
    <section
      className="bg-white overflow-hidden w-full box-border px-5 py-12 lg:px-[var(--sec-px)] lg:py-[var(--sec-py)]"
      style={{
        "--sec-px": v(67),
        "--sec-py": v(120),
      } as React.CSSProperties}
    >
      {/* CTA Card */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="relative w-full bg-[#fff8e6] overflow-hidden rounded-3xl lg:rounded-[var(--card-r)] shadow-[0px_5px_14px_0px_rgba(8,15,52,0.04)] h-auto lg:h-[var(--card-h)] py-10 lg:py-0"
        style={{
          "--card-r": v(20),
          "--card-h": v(366),
        } as React.CSSProperties}
      >
        {/* Decorative pattern overlay */}
        <img
          src={imgMaskGroup}
          alt=""
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            pointerEvents: "none",
          }}
        />

        {/* Content row — vertically centred, left-inset v(65.45) from card edge */}
        <div
          className="relative lg:absolute top-0 lg:top-1/2 lg:-translate-y-1/2 left-0 lg:left-[var(--content-l)] flex flex-col lg:flex-row items-center px-5 lg:px-0 gap-8 lg:gap-[var(--content-g)] w-full"
          style={{
            "--content-l": v(65.45),
            "--content-g": v(112),
          } as React.CSSProperties}
        >
          {/* Left: text block */}
          <motion.div
            variants={textVariants}
            className="flex flex-col shrink-0 gap-4 lg:gap-[var(--t-gap)] w-full lg:w-[var(--t-w)] text-center lg:text-left"
            style={{
              "--t-gap": v(18),
              "--t-w": v(586),
            } as React.CSSProperties}
          >
            <p
              className="text-[32px] lg:text-[var(--h-fs)] leading-tight lg:leading-[var(--h-lh)]"
              style={{
                fontFamily: "Satoshi, sans-serif",
                fontWeight: 700,
                "--h-fs": v(34),
                "--h-lh": v(46),
                color: "#333",
                margin: 0,
              } as React.CSSProperties}
            >
              Stay Covered. Stay In Control.
            </p>
            <p
              className="text-[16px] lg:text-[var(--p-fs)] leading-normal lg:leading-[var(--p-lh)]"
              style={{
                fontFamily: "Satoshi, sans-serif",
                fontWeight: 400,
                "--p-fs": v(18),
                "--p-lh": v(30),
                color: "rgba(51,51,51,0.8)",
                margin: 0,
              } as React.CSSProperties}
            >
              No queues. No paperwork. Just simple, smart tools that put you in
              control. Whether you&apos;re renewing your policy, verifying your
              motor insurance, or making a claim — we&apos;ve made it quick,
              clear, and 100% digital. Because peace of mind shouldn&apos;t
              come with extra stress.
            </p>
          </motion.div>

          {/* Right: CTA buttons */}
          <motion.div variants={btnGroupVariants} className="flex flex-col lg:flex-row items-center shrink-0 w-full lg:w-auto gap-4 lg:gap-[var(--btns-gap)]" style={{ "--btns-gap": v(44) } as React.CSSProperties}>
            {/* Renew My Policy — solid orange pill */}
            <div
              className="bg-[#ff9100] relative flex w-full lg:w-[var(--btn-w)] h-20 lg:h-[var(--btn-h)] flex-col justify-end box-border cursor-pointer rounded-full lg:rounded-[var(--btn-r)] px-6 lg:px-[var(--btn-px)] py-4 lg:py-[var(--btn-py)]"
              style={{
                "--btn-w": v(297),
                "--btn-h": v(113),
                "--btn-px": v(36),
                "--btn-py": v(21),
                "--btn-r": v(100),
              } as React.CSSProperties}
            >
              <img
                src={imgArrowRenew}
                alt=""
                className="absolute top-4 right-6 w-8 h-7 lg:top-[var(--ic-top)] lg:right-[var(--ic-right)] lg:w-[var(--ic-w)] lg:h-[var(--ic-h)]"
                style={{
                  "--ic-top": v(21),
                  "--ic-right": v(36),
                  "--ic-w": v(37.478),
                  "--ic-h": v(32.34),
                  maxWidth: "none",
                  display: "block",
                } as React.CSSProperties}
              />
              <div
                className="text-[18px] lg:text-[var(--bt-fs)] leading-[1.2] lg:leading-[var(--bt-lh)]"
                style={{
                  fontFamily: "Satoshi, sans-serif",
                  fontWeight: 700,
                  "--bt-fs": v(18),
                  "--bt-lh": v(22),
                  color: "#fff8e6",
                } as React.CSSProperties}
              >
                <p style={{ margin: 0 }}>Renew</p>
                <p style={{ margin: 0 }}>My Policy</p>
              </div>
            </div>

            {/* Verify Motor Policy — outline orange pill */}
            <div
              className="border-2 border-[#ff9100] relative flex w-full lg:w-[var(--btn-w)] h-20 lg:h-[var(--btn-h)] flex-col justify-end box-border cursor-pointer rounded-full lg:rounded-[var(--btn-r)] px-6 lg:px-[var(--btn-px)] py-4 lg:py-[var(--btn-py)]"
              style={{
                "--btn-w": v(318.862),
                "--btn-h": v(113),
                "--btn-px": v(36),
                "--btn-py": v(21),
                "--btn-r": v(100),
              } as React.CSSProperties}
            >
              <img
                src={imgArrowVerify}
                alt=""
                className="absolute top-4 right-6 w-8 h-7 lg:top-[var(--ic-top)] lg:right-[var(--ic-right)] lg:w-[var(--ic-w)] lg:h-[var(--ic-h)]"
                style={{
                  "--ic-top": v(21),
                  "--ic-right": v(36),
                  "--ic-w": v(37.478),
                  "--ic-h": v(32.34),
                  maxWidth: "none",
                  display: "block",
                } as React.CSSProperties}
              />
              <div
                className="text-[18px] lg:text-[var(--bt-fs)] leading-[1.2] lg:leading-[var(--bt-lh)]"
                style={{
                  fontFamily: "Satoshi, sans-serif",
                  fontWeight: 700,
                  "--bt-fs": v(18),
                  "--bt-lh": v(22),
                  color: "#ff9100",
                } as React.CSSProperties}
              >
                <p style={{ margin: 0 }}>Verify</p>
                <p style={{ margin: 0 }}>Motor Policy</p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
