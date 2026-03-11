"use client";
/* eslint-disable @next/next/no-img-element */
import { motion, Variants } from "framer-motion";

const imgBackground = "/figma/5b2acc41-27b8-4583-a305-c35305e23f2b.png";
const imgCorporateIllus = "/figma/9cac1ba8-de89-4051-9d6b-4c6a4134ed6a.png";
const imgRetailIllus = "/figma/4b64c102-5685-44b5-9ea8-3ee69e54cd33.png";
const imgBadgeMedal = "/figma/813af92c-d57b-48f5-9334-60fa0ce70419.png";
const imgBusinessCenter = "/figma/2cbda2d4-9850-4058-ad06-d4940bdf9b10.svg";
const imgFamilyIcon = "/figma/db826c0f-3ea3-485a-9612-74e4e4660989.svg";
const imgMarine = "/figma/6c45ae23-dcc6-4c15-ae2a-627e9a7da044.svg";
const imgAviation = "/figma/8f139f10-d199-4d88-845c-641c7797ee34.svg";
const imgAgriculture = "/figma/c18a0586-5d94-4104-b5a6-e74412a15449.svg";
const imgFireProperty = "/figma/9e991b79-285a-44c1-b97d-47f1fc539485.svg";
const imgTravel = "/figma/47ca8e32-ef27-46ea-98d4-a58b1e03989e.svg";
const imgMotor = "/figma/89b21851-bcae-4730-ba68-6d0938e1d92e.svg";
const imgEngineering = "/figma/bdefbed5-5f6e-4992-9f89-81774f7d995b.svg";
const imgGeneralAccident = "/figma/6e46f20f-a5ee-4eb3-990b-37f9dfed13e1.svg";
const imgProtection = "/figma/9550b6d9-e033-45dd-b873-caf510c857c2.svg";
const imgEducation = "/figma/5f48c6c1-a87d-48e1-9026-0aca9b86a53c.svg";
const imgFamilyWelfare = "/figma/01b3546e-b3a2-439e-bb17-af8600ab5d3c.svg";
const imgSavings = "/figma/988347a6-28a0-4a41-829a-7373925e5861.svg";

type ChipItem = { icon: string; label: string };

const corpRow1: ChipItem[] = [
  { icon: imgMarine, label: "Marine" },
  { icon: imgAviation, label: "Aviation" },
  { icon: imgAgriculture, label: "Agriculture" },
  { icon: imgFireProperty, label: "Fire & Property" },
];
const corpRow2: ChipItem[] = [
  { icon: imgTravel, label: "Travel" },
  { icon: imgMotor, label: "Motor" },
  { icon: imgEngineering, label: "Engineering" },
  { icon: imgGeneralAccident, label: "General Accident" },
];
const retailChips: ChipItem[] = [
  { icon: imgProtection, label: "Protection" },
  { icon: imgEducation, label: "Education" },
  { icon: imgFamilyWelfare, label: "Family Welfare" },
  { icon: imgSavings, label: "Savings" },
];

function Chip({ icon, label }: ChipItem) {
  return (
    <div className="flex items-center bg-gray-50 border border-gray-100 gap-2 rounded-full px-4 py-2 shrink-0 hover:bg-white hover:shadow-sm hover:border-gray-200 transition-all duration-300">
      <img src={icon} alt="" className="w-4 h-4 shrink-0 opacity-80" />
      <span
        className="font-medium text-gray-700 whitespace-nowrap leading-[1.3] text-[13px]"
        style={{ fontFamily: "'Satoshi', sans-serif" }}
      >
        {label}
      </span>
    </div>
  );
}

export default function CoveragePlans() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const ctaBtnClasses = "mt-auto inline-flex outline-none items-center justify-between rounded-full p-2 pl-6 transition-all duration-300 w-full sm:w-fit group/btn";
  const getCtaBtnClasses = (isRetail: boolean) => 
     isRetail 
     ? "bg-white text-[#1A1A1A] hover:bg-[#FF9100] hover:text-white"
     : "bg-[#1A1A1A] text-white hover:bg-[#FF9100]";

  return (
    <section className="relative w-full bg-[#FCF8EE] px-5 sm:px-8 lg:px-[3.88%] py-16 md:py-24 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#FFFDF8] to-[#FCF8EE] opacity-60 pointer-events-none" />

      {/* Inner container */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="relative z-10 w-full max-w-[1240px] mx-auto flex flex-col items-center gap-12 md:gap-16"
      >
        {/* ── Section header ── */}
        <motion.div variants={itemVariants} className="flex flex-col items-center text-center gap-6 max-w-[800px]">
          {/* "Our Plans" badge */}
          <div className="inline-flex items-center gap-2 bg-orange-50/80 backdrop-blur-sm border border-orange-200 rounded-full px-5 py-2 shadow-sm">
            <img src={imgBadgeMedal} alt="" className="w-6 h-6" />
            <span
              className="text-[14px] font-semibold text-orange-900 tracking-wide"
              style={{ fontFamily: "'Satoshi', sans-serif" }}
            >
              Our Plans
            </span>
          </div>

          <h2
            className="text-[#1A1A1A] font-bold text-[32px] md:text-[46px] leading-[1.15] tracking-tight"
            style={{ fontFamily: "'Satoshi', sans-serif" }}
          >
            Coverage that fits today and prepares you for tomorrow.
          </h2>

          <p
            className="text-[16px] md:text-[20px] leading-relaxed text-gray-600 max-w-[90%]"
            style={{ fontFamily: "'Satoshi', sans-serif" }}
          >
            Whether you&apos;re securing your family&apos;s future or protecting
            your business assets, our flexible plans are designed to grow with
            your needs.
          </p>
        </motion.div>

        {/* ── Two plan panels ── */}
        <div className="flex flex-col lg:flex-row w-full gap-6 md:gap-8">
          
          {/* Corporate Plans panel */}
          <motion.div
            variants={itemVariants}
            className="group relative bg-white rounded-[32px] overflow-hidden w-full flex flex-col border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-500"
          >
            {/* Absolute illustration background (Subtle, bottom right) */}
            <div className="absolute -bottom-10 -right-10 w-72 h-72 opacity-[0.08] lg:opacity-[0.15] group-hover:opacity-[0.25] group-hover:scale-110 transition-all duration-700 pointer-events-none z-0">
               <img src={imgCorporateIllus} className="w-full h-full object-contain" alt="" />
            </div>

            <div className="relative z-10 p-8 md:p-10 flex flex-col h-full gap-8">
              
              <div className="flex flex-row items-center justify-between gap-4">
                 <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center shadow-inner border border-white shrink-0">
                    <img src={imgBusinessCenter} className="w-7 h-7 opacity-90" alt="" />
                 </div>
                 <div className="inline-flex items-center gap-2 bg-gray-50 border border-gray-100 rounded-full px-4 py-2">
                    <span className="text-[12px] font-bold text-gray-500 uppercase tracking-widest" style={{ fontFamily: "'Satoshi', sans-serif" }}>Best For Businesses</span>
                 </div>
              </div>

              <div>
                 <h3 className="text-[22px] md:text-[26px] font-bold text-gray-900 mb-4 tracking-tight" style={{ fontFamily: "'Satoshi', sans-serif" }}>
                    Corporate Plans
                 </h3>
                 <p className="text-[16px] md:text-[17px] leading-relaxed text-gray-500" style={{ fontFamily: "'Satoshi', sans-serif" }}>
                    Comprehensive protection designed for businesses across
                    industries. Our corporate plans are tailored to mitigate risk
                    and ensure continuity, no matter the scale of your operations.
                 </p>
              </div>

              {/* Category chips */}
              <div className="flex flex-wrap items-center gap-2">
                 {[...corpRow1, ...corpRow2].map((c) => (
                   <Chip key={c.label} {...c} />
                 ))}
              </div>

              {/* CTA */}
              <button className={`${ctaBtnClasses} ${getCtaBtnClasses(false)} mt-4`}>
                 <span className="text-[15px] font-semibold tracking-wide pr-6 whitespace-nowrap" style={{ fontFamily: "'Satoshi', sans-serif" }}>
                    Explore Corporate Plans
                 </span>
                 <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 group-hover/btn:translate-x-1">
                    <svg className="w-5 h-5 text-white" viewBox="0 0 18 18" fill="none">
                       <path d="M7 4L12 9L7 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                 </div>
              </button>
            </div>
          </motion.div>

          {/* Retail Plans panel (Dark aesthetic) */}
          <motion.div
            variants={itemVariants}
            className="group relative bg-[#1c1c1c] rounded-[32px] overflow-hidden w-full flex flex-col shadow-2xl hover:-translate-y-1 transition-all duration-500"
          >
            {/* Dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#2a2a2a] to-[#121212]" style={{ zIndex: 0 }} />
            
            {/* Absolute illustration background (Subtle, bottom right) */}
            <div className="absolute -bottom-10 -right-6 w-80 h-80 opacity-25 group-hover:opacity-40 group-hover:scale-110 transition-all duration-700 pointer-events-none" style={{ zIndex: 0 }}>
               <img src={imgRetailIllus} className="w-full h-full object-contain filter grayscale invert opacity-50" alt="" />
            </div>

            <div className="relative p-8 md:p-10 flex flex-col h-full gap-8" style={{ zIndex: 10 }}>
              
              <div className="flex flex-row items-center justify-between gap-4">
                 <div className="w-14 h-14 bg-[rgba(255,255,255,0.1)] rounded-2xl flex items-center justify-center border border-[rgba(255,255,255,0.05)] backdrop-blur-md shrink-0">
                    <img src={imgFamilyIcon} className="w-7 h-7 filter brightness-0 invert opacity-90" alt="" />
                 </div>
                 <div className="inline-flex items-center gap-2 bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-full px-4 py-2">
                    <span className="text-[12px] font-bold text-[rgba(255,255,255,0.5)] uppercase tracking-widest" style={{ fontFamily: "'Satoshi', sans-serif" }}>Best For Families</span>
                 </div>
              </div>

              <div>
                 <h3 className="text-[22px] md:text-[26px] font-bold text-[#FFFFFF] mb-4 tracking-tight" style={{ fontFamily: "'Satoshi', sans-serif" }}>
                    Retail Plans
                 </h3>
                 <p className="text-[16px] md:text-[17px] leading-relaxed text-[rgba(255,255,255,0.6)]" style={{ fontFamily: "'Satoshi', sans-serif" }}>
                    Flexible, affordable insurance solutions built around your
                    lifestyle and goals. Whether you&apos;re saving, securing
                    education, or planning for the unexpected, our retail plans
                    offer peace of mind for every stage of life.
                 </p>
              </div>

              {/* Category chips */}
              <div className="flex flex-col gap-3">
                 <div className="flex flex-wrap items-center gap-2">
                    {retailChips.map((c) => (
                      <div key={c.label} className="flex items-center bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.1)] gap-2 rounded-full px-4 py-2 shrink-0 hover:bg-[rgba(255,255,255,0.2)] transition-all duration-300 backdrop-blur-sm">
                         <img src={c.icon} alt="" className="w-4 h-4 shrink-0 filter brightness-0 invert opacity-80" />
                         <span className="font-medium text-[rgba(255,255,255,0.9)] whitespace-nowrap leading-[1.3] text-[13px]" style={{ fontFamily: "'Satoshi', sans-serif" }}>
                           {c.label}
                         </span>
                      </div>
                    ))}
                 </div>
              </div>

              {/* CTA */}
              <button className={`${ctaBtnClasses} ${getCtaBtnClasses(true)} mt-auto`}>
                 <span className="text-[15px] font-semibold tracking-wide pr-6 whitespace-nowrap" style={{ fontFamily: "'Satoshi', sans-serif" }}>
                    Explore Retail Plans
                 </span>
                 <div className="w-10 h-10 bg-[rgba(0,0,0,0.05)] group-hover/btn:bg-[rgba(255,255,255,0.2)] rounded-full flex items-center justify-center shrink-0 transition-all duration-300 group-hover/btn:translate-x-1">
                    <svg className="w-5 h-5 text-current" viewBox="0 0 18 18" fill="none">
                       <path d="M7 4L12 9L7 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                 </div>
              </button>
            </div>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
}
