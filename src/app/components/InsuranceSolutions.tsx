"use client";
/* eslint-disable @next/next/no-img-element */
import { motion, Variants } from "framer-motion";

const imgPhoto = "/figma/4bb7d779-8b48-4857-b0e9-268ff2194703.jpg";
const imgPetal1 = "/figma/c993390d-828e-45e0-9ab1-051d7d465a28.svg";
const imgPetal2 = "/figma/906f8334-5806-481b-9915-b8b9b8fbb05d.svg";

const v = (px: number) => `${((px / 1728) * 100).toFixed(3)}vw`;

export default function InsuranceSolutions() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section
      className="w-full bg-white px-5 lg:px-[var(--sec-px)] pb-10 lg:pb-[var(--sec-pb)] overflow-hidden"
      style={{ "--sec-px": v(67), "--sec-pb": v(96) } as React.CSSProperties}
    >
      {/* Two-panel row */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="flex flex-col lg:flex-row items-center"
      >

        {/* ── Left panel ── */}
        <motion.div
          variants={itemVariants}
          className="relative overflow-hidden flex-1 flex flex-col justify-center bg-[#FFF8E6] rounded-t-3xl lg:rounded-none lg:rounded-[var(--panel-rad)] p-6 py-10 lg:p-[var(--panel-p)] lg:min-h-[var(--panel-mh)] gap-6 lg:gap-[var(--panel-gap)]"
          style={{
            "--panel-rad": `${v(24)} 0 ${v(24)} ${v(24)}`,
            "--panel-p": `${v(180)} ${v(52)}`,
            "--panel-mh": v(725),
            "--panel-gap": v(32),
          } as React.CSSProperties}
        >
          {/* Decorative petal — top-left corner */}
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
            className="absolute pointer-events-none"
            style={{
              top: v(-92), left: v(-89),
              width: v(260), height: v(260),
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            <img
              alt=""
              src={imgPetal1}
              style={{ width: v(200), height: v(200), transform: "rotate(67.85deg)" }}
            />
          </motion.div>

          {/* Decorative petal — bottom area */}
          <motion.div
            animate={{ rotate: [0, -360] }}
            transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
            className="hidden lg:flex absolute pointer-events-none items-center justify-center"
            style={{
              left: v(545), top: v(568),
              width: v(280), height: v(280),
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            <img
              alt=""
              src={imgPetal2}
              style={{ width: v(200), height: v(200), transform: "rotate(-37.68deg)" }}
            />
          </motion.div>

          {/* Heading + description */}
          <div className="relative flex flex-col gap-4 lg:gap-[var(--text-gap)]" style={{ "--text-gap": v(20) } as React.CSSProperties}>
            <h2
              className="text-[#333] font-bold text-[32px] leading-tight lg:text-[var(--h-size)] tracking-tight lg:tracking-[-0.88px] w-full lg:w-[var(--text-w)]"
              style={{
                fontFamily: "'Satoshi', sans-serif",
                "--h-size": v(44),
                "--text-w": v(615),
              } as React.CSSProperties}
            >
              General Insurance solutions for all that matters
            </h2>
            <p
              className="text-[rgba(51,51,51,0.76)] text-[16px] leading-[24px] lg:text-[var(--p-size)] lg:leading-[var(--p-lh)] tracking-[-0.4px] w-full lg:w-[var(--text-w)]"
              style={{
                fontFamily: "'Satoshi', sans-serif",
                "--p-size": v(20),
                "--p-lh": v(32),
              } as React.CSSProperties}
            >
              Tangerine General Insurance provides comprehensive, reliable, and innovative non-life
              insurance solutions that protect what matters most to your business and you, maximizing
              asset protection while minimizing liability exposure.
            </p>
          </div>

          {/* CTA button */}
          <button
            className="relative flex items-center justify-center w-full lg:w-fit p-4 px-6 lg:p-[var(--btn-p)] rounded-full lg:rounded-[var(--btn-rad)] cursor-pointer"
            style={{
              background:
                "radial-gradient(ellipse 84px 290px at 50% -333%, #ffffff 0%, #FFE4BF 25%, #FFC880 50%, #FFBA60 62.5%, #FFAD40 75%, #FF9F20 87.5%, #FF9100 100%)",
              border: "1.6px solid rgba(255,255,255,0.2)",
              "--btn-p": `${v(20)} ${v(24)}`,
              "--btn-rad": v(40),
              boxShadow:
                "0px 2px 10px 0px rgba(79,79,79,0.2), inset 0px -4px 17px 0px rgba(255,255,255,0.25)",
            } as React.CSSProperties}
          >
            <span
              className="text-[16px] lg:text-[var(--text-s)] tracking-[-0.4px] font-medium"
              style={{
                fontFamily: "'Satoshi', sans-serif",
                color: "rgba(255,255,255,0.9)",
                "--text-s": v(20),
              } as React.CSSProperties}
            >
              Get Started Now
            </span>
          </button>
        </motion.div>

        {/* ── Right panel — photo ── */}
        <motion.div
          variants={itemVariants}
          className="flex-shrink-0 overflow-hidden w-full lg:w-[var(--panel-w)] h-[300px] lg:h-[var(--panel-h)] rounded-b-3xl lg:rounded-none lg:rounded-[var(--panel-rad)]"
          style={{
            "--panel-w": v(875),
            "--panel-h": v(725),
            "--panel-rad": `0 ${v(24)} ${v(24)} ${v(24)}`,
          } as React.CSSProperties}
        >
          <img
            alt="Team of people"
            src={imgPhoto}
            className="w-full h-full object-cover"
          />
        </motion.div>

      </motion.div>
    </section>
  );
}
