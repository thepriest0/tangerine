"use client";
/* eslint-disable @next/next/no-img-element */
import React from "react";
import { motion, Variants } from "framer-motion";

const v = (px: number) => `calc(${px} * var(--v-scale, 100vw / 1728))`;

// Avatars (order: Chimamanda, Brian, Akosua, Eric, Thandiwe, Joseph)
const imgImage = "/figma/a3d74288-12ce-4ec3-af53-61754e6cc276.png";
const imgImage1 = "/figma/1cde366c-1d04-4cf7-ac41-130036992f1a.png";
const imgImage2 = "/figma/d24215f4-74fc-473d-882a-f38d58926511.png";
const imgImage3 = "/figma/4386af0f-a121-4736-9b7e-d1254bbb5969.png";
const imgImage4 = "/figma/322839da-7575-43b5-9699-16387bc69a04.png";
const imgImage5 = "/figma/327d7bf4-7730-4b1f-a06d-61e1aa7c8bb4.png";
const imgTwitter = "/figma/20f2d94b-8a81-4493-a596-f7befd43be11.svg";

type TestimonialData = {
  name: string;
  location: string;
  avatar: string;
  cropStyle: React.CSSProperties | null;
  quote: string;
};

const testimonials: TestimonialData[] = [
  {
    name: "Chimamanda Eze",
    location: "Lagos, Nigeria",
    avatar: imgImage,
    cropStyle: null,
    quote:
      "Tangerine made everything so easy. From signing up to filing a claim, I didn't need to call or visit anyone — it was all done online.",
  },
  {
    name: "Brian Otieno",
    location: "Nairobi, Kenya",
    avatar: imgImage1,
    cropStyle: null,
    quote:
      "I got stranded abroad due to a canceled flight. Tangerine stepped in and helped me sort things out quickly. It honestly saved me.",
  },
  {
    name: "Akosua Mensah",
    location: "Accra, Ghana",
    avatar: imgImage2,
    cropStyle: {
      position: "absolute",
      left: "-47.62%",
      top: "1.19%",
      width: "150%",
      height: "100%",
    },
    quote:
      "I had a minor accident and expected the usual delays — but Tangerine sorted out my claim within days. Super impressed.",
  },
  {
    name: "Eric Nshimiyimana",
    location: "Kigali, Rwanda",
    avatar: imgImage3,
    cropStyle: {
      position: "absolute",
      left: "-43.05%",
      top: "0%",
      width: "150.38%",
      height: "100%",
    },
    quote:
      "I wanted something that protects my family if anything happens. With Tangerine, I finally feel we're truly covered.",
  },
  {
    name: "Thandiwe Mokoena",
    location: "Johannesburg, South Africa",
    avatar: imgImage4,
    cropStyle: {
      position: "absolute",
      left: "-40.48%",
      top: "-1.19%",
      width: "150%",
      height: "100%",
    },
    quote:
      "We've worked with several insurers in the past. Tangerine stands out for how responsive and customized their service is.",
  },
  {
    name: "Joseph Kaggwa",
    location: "Kampala, Uganda",
    avatar: imgImage5,
    cropStyle: {
      position: "absolute",
      left: "-2.38%",
      top: "-5.95%",
      width: "100%",
      height: "150%",
    },
    quote:
      "After a break-in, Tangerine helped cover my damages fast. The process was transparent and surprisingly smooth.",
  },
];

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const rowVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

function TestimonialCard({ t }: { t: TestimonialData }) {
  return (
    /* Outer card container — isolate stacking context, pb reserves space for avatar overlap */
    <motion.div
      variants={cardVariants}
      style={{
        display: "flex",
        flexDirection: "column",
        flex: "1 0 0",
        isolation: "isolate",
        alignItems: "flex-start",
        paddingBottom: v(46.8),
        position: "relative",
        minWidth: 0,
      }}
    >
      {/* Floating avatar — z:2, negative bottom margin pulls the card up beneath it */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          marginBottom: `calc(-1 * ${v(46.8)})`,
          paddingLeft: v(43.2),
          flexShrink: 0,
          position: "relative",
          zIndex: 2,
        }}
      >
        <div
          style={{
            border: `${v(7.2)} solid white`,
            borderRadius: "120px",
            flexShrink: 0,
            width: v(84),
            height: v(84),
            position: "relative",
            pointerEvents: "none",
            boxSizing: "content-box",
          }}
        >
          {/* Avatar bg + photo */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "120px",
              backgroundColor: "#fbf9ec",
              overflow: "hidden",
            }}
          >
            {t.cropStyle ? (
              <img
                alt={t.name}
                src={t.avatar}
                style={{ ...t.cropStyle, maxWidth: "none" }}
              />
            ) : (
              <img
                alt={t.name}
                src={t.avatar}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            )}
          </div>
          {/* Inner glow ring */}
          <div
            style={{
              position: "absolute",
              inset: `calc(-1 * ${v(7.2)})`,
              borderRadius: "inherit",
              boxShadow: `inset 0px ${v(2.4)} ${v(2.4)} 0px rgba(226,209,250,0.5)`,
              pointerEvents: "none",
            }}
          />
        </div>
      </div>

      {/* White card wrapper — z:1, negative bottom margin so outer container shrinks to fit */}
      <div
        style={{
          backgroundColor: "white",
          padding: v(7.2),
          borderRadius: v(28.8),
          flexShrink: 0,
          width: "100%",
          zIndex: 1,
          position: "relative",
          marginBottom: `calc(-1 * ${v(46.8)})`,
          boxSizing: "border-box",
        }}
      >
        {/* Inner card */}
        <div
          style={{
            backgroundColor: "#fbfafe",
            border: `${v(1.2)} solid #ede9fc`,
            borderRadius: v(24),
            paddingTop: v(60),
            paddingBottom: v(48),
            paddingLeft: v(36),
            paddingRight: v(36),
            display: "flex",
            flexDirection: "column",
            gap: v(19.2),
            alignItems: "flex-start",
            overflow: "hidden",
          }}
        >
          {/* Name + location + twitter row */}
          <div
            style={{
              display: "flex",
              gap: v(14.4),
              alignItems: "center",
              width: "100%",
            }}
          >
            <div
              style={{
                flex: "1 0 0",
                display: "flex",
                flexDirection: "column",
                gap: v(4.8),
                alignItems: "flex-start",
                minWidth: 0,
              }}
            >
              <p
                className="text-[18px] lg:text-[var(--n-fs)] leading-tight lg:leading-[1.2]"
                style={{
                  fontFamily: "Satoshi, sans-serif",
                  fontWeight: 700,
                  "--n-fs": v(20),
                  color: "#333",
                  width: "100%",
                  margin: 0,
                } as React.CSSProperties}
              >
                {t.name}
              </p>
              <p
                className="text-[14px] lg:text-[var(--loc-fs)] leading-normal lg:leading-[1.5]"
                style={{
                  fontFamily: "Satoshi, sans-serif",
                  fontWeight: 500,
                  "--loc-fs": v(18),
                  color: "rgba(51,51,51,0.5)",
                  width: "100%",
                  margin: 0,
                } as React.CSSProperties}
              >
                {t.location}
              </p>
            </div>
            {/* Twitter/X button */}
            <div
              style={{
                backgroundColor: "#f8f6fe",
                border: `${v(1.2)} solid #ede9fc`,
                padding: v(14.4),
                borderRadius: "120px",
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img
                alt="Twitter"
                src={imgTwitter}
                style={{
                  width: v(31.2),
                  height: v(31.2),
                  display: "block",
                  maxWidth: "none",
                }}
              />
            </div>
          </div>

          {/* Divider */}
          <div
            style={{ width: "100%", height: "1px", backgroundColor: "#ede9fc", flexShrink: 0 }}
          />

          {/* Quote */}
          <p
            className="text-[16px] lg:text-[var(--q-fs)] leading-normal lg:leading-[1.5]"
            style={{
              fontFamily: "Satoshi, sans-serif",
              fontWeight: 500,
              "--q-fs": v(18),
              color: "rgba(51,51,51,0.8)",
              width: "100%",
              margin: 0,
            } as React.CSSProperties}
          >
            {t.quote}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  const row1 = testimonials.slice(0, 3);
  const row2 = testimonials.slice(3, 6);

  return (
    <section
      className="bg-white overflow-hidden w-full box-border px-5 lg:px-[var(--s-px)] py-12 lg:py-[var(--s-py)]"
      style={{
        "--s-px": v(67),
        "--s-py": v(120),
      } as React.CSSProperties}
    >
      {/* Inner container */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: v(72),
          alignItems: "center",
          width: "100%",
        }}
      >
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
          className="max-lg:[--v-scale:calc(100vw/390)]"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: v(18),
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Badge */}
          <div
            style={{
              backgroundColor: "rgba(255,145,0,0.18)",
              border: "1.5px dashed rgba(51,51,51,0.1)",
              display: "flex",
              gap: v(8),
              alignItems: "center",
              justifyContent: "center",
              paddingLeft: v(15),
              paddingRight: v(15),
              paddingTop: v(6),
              paddingBottom: v(6),
              borderRadius: v(32),
              flexShrink: 0,
            }}
          >
            {/* Medal star icon */}
            <svg
              style={{ width: v(32), height: v(32), flexShrink: 0 }}
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle cx="12" cy="10" r="6" fill="#FF9100" fillOpacity="0.9" />
              <polygon
                points="12,16 8.5,22 12,20.5 15.5,22"
                fill="#FF9100"
                fillOpacity="0.75"
              />
              <path
                d="M9.5 10 L11 8.5 L12 7 L13 8.5 L14.5 10 L13 10 L12 11.5 L11 10 Z"
                fill="white"
                fillOpacity="0.6"
              />
            </svg>
            <p
              className="text-[14px] lg:text-[var(--t-fs)]"
              style={{
                fontFamily: "Satoshi, sans-serif",
                fontWeight: 500,
                "--t-fs": v(16),
                letterSpacing: "-0.32px",
                color: "rgba(51,51,51,0.8)",
                whiteSpace: "nowrap",
                margin: 0,
              } as React.CSSProperties}
            >
              Testimonial
            </p>
          </div>

          {/* Heading */}
          <p
            className="w-full lg:w-[var(--h-w)] text-[32px] leading-tight lg:text-[var(--h-fs)]"
            style={{
              fontFamily: "Satoshi, sans-serif",
              fontWeight: 700,
              "--h-fs": v(48),
              letterSpacing: "-0.96px",
              color: "#333",
              textAlign: "center",
              "--h-w": v(940),
              margin: 0,
            } as React.CSSProperties}
          >
            Don&apos;t worry, you are in good hands!
          </p>

          {/* Subtitle */}
          <p
            className="w-full lg:w-[var(--p-w)] text-[16px] leading-normal lg:text-[var(--p-fs)] lg:leading-[var(--p-lh)]"
            style={{
              fontFamily: "Satoshi, sans-serif",
              fontWeight: 500,
              "--p-fs": v(22),
              "--p-lh": v(26),
              letterSpacing: "-0.44px",
              color: "rgba(51,51,51,0.76)",
              textAlign: "center",
              "--p-w": v(842),
              margin: 0,
            } as React.CSSProperties}
          >
            From families planning for the future to businesses protecting what
            matters most — see how Tangerine is making a difference.
          </p>
        </motion.div>

        {/* ── Cards container ── */}
        <div
          className="bg-gradient-to-b from-[#fcf9ec] to-[#fffef8] border-[1.2px] border-transparent overflow-hidden flex flex-col items-start w-full box-border rounded-3xl lg:rounded-[var(--c-rad)] p-6 lg:p-[var(--c-pad)] gap-10 lg:gap-[var(--c-gap)]"
          style={{
            "--c-rad": v(60),
            "--c-pad": v(60),
            "--c-gap": v(48),
          } as React.CSSProperties}
        >
          {/* Row 1 */}
          <motion.div
            variants={rowVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="flex flex-col lg:flex-row gap-10 lg:gap-[var(--row-gap)] items-start w-full"
            style={{ "--row-gap": v(24) } as React.CSSProperties}
          >
            {row1.map((t) => (
              <TestimonialCard key={t.name} t={t} />
            ))}
          </motion.div>

          {/* Row 2 */}
          <motion.div
            variants={rowVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="flex flex-col lg:flex-row gap-10 lg:gap-[var(--row-gap)] items-start w-full"
            style={{ "--row-gap": v(24) } as React.CSSProperties}
          >
            {row2.map((t) => (
              <TestimonialCard key={t.name} t={t} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

