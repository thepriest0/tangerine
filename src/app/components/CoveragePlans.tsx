"use client";
import { motion, Variants } from "framer-motion";

type PlanCard = {
  name: string;
  subtitle: string;
  description: string;
  quote: string;
  quoteLabel: string;
  buttonText: string;
  features: string[];
  cardClass: string;
  actionClass: string;
  highlight?: string;
};

function CheckRow({ label }: { label: string }) {
  return (
    <div className="flex items-start gap-2 text-[13px] leading-[1.45] text-[#5C5C67]">
      <span className="mt-[2px] inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white/80 border border-[#DCD9F2]">
        <svg className="h-[9px] w-[9px] text-[#8071EA]" viewBox="0 0 16 16" fill="none">
          <path d="M3.5 8.25L6.6 11.2L12.5 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span style={{ fontFamily: "'Satoshi', sans-serif" }}>{label}</span>
    </div>
  );
}

export default function CoveragePlans() {
  const cards: PlanCard[] = [
    {
      name: "Retail Basic",
      subtitle: "Ideal for individuals and families",
      description:
        "Flexible, affordable insurance solutions built around your lifestyle and goals.",
      quote: "Custom quote",
      quoteLabel: "Built around your needs",
      buttonText: "Explore Retail Plans",
      features: ["🛡️ Protection", "🎓 Education", "👨‍👩‍👧‍👦 Family Welfare", "💰 Savings"],
      cardClass: "bg-[#EEF0FF] border-[#DDE0F5]",
      actionClass: "bg-white text-[#151515] border border-[#D8DBEE] hover:bg-[#F7F8FF]",
    },
    {
      name: "Corporate Premium",
      subtitle: "Perfect for growing businesses",
      description:
        "Comprehensive protection designed for businesses across industries and operations.",
      quote: "Custom quote",
      quoteLabel: "Aligned to business risk",
      buttonText: "Explore Corporate Plans",
      features: ["🚢 Marine", "✈️ Aviation", "🌾 Agriculture", "🔥 Fire & Property", "🧳 Travel", "🚗 Motor"],
      cardClass: "bg-[#FFF5DF] border-[#F2E1B7]",
      actionClass: "bg-[#0E0E10] text-white hover:bg-[#25252B]",
      highlight: "Most popular",
    },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section className="relative overflow-hidden px-5 py-16 md:px-10 md:py-24 bg-[#FFFDF5]">
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <div className="absolute inset-x-12 top-16 h-[1px] bg-[#EDE7D8]" />
        <div className="absolute inset-x-20 bottom-20 h-[1px] bg-[#EFE9DD]" />
        <div className="absolute left-20 top-24 h-[70%] w-[1px] bg-[#F1ECE1]" />
        <div className="absolute right-20 top-16 h-[65%] w-[1px] bg-[#F1ECE1]" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="relative z-10 mx-auto flex w-full max-w-[1260px] flex-col gap-10 md:gap-14"
      >
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 gap-8 rounded-[28px] border border-[#ECE6D9] bg-[#FFFCF6] p-6 sm:p-8 lg:grid-cols-[1.35fr_1fr] lg:items-end"
        >
          <div className="max-w-[640px]">
            <h2
              className="text-[44px] leading-[1.05] tracking-[-1.4px] text-[#15131D] sm:text-[56px]"
              style={{ fontFamily: "'Satoshi', sans-serif" }}
            >
              Flexible plans
              <br />
              for <span className="font-light italic text-[#5A5968]">every need</span>
            </h2>
          </div>

          <div className="flex flex-col gap-4 lg:items-start">
            <p
              className="max-w-[420px] text-[16px] leading-[1.6] text-[#5A5968]"
              style={{ fontFamily: "'Satoshi', sans-serif" }}
            >
              Explore plan options for individuals, families, and businesses.
              Find the right coverage path for your goals and risk profile.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {cards.map((card) => (
            <motion.article
              key={card.name}
              variants={itemVariants}
              className={`group relative flex h-full flex-col rounded-[24px] border p-6 sm:p-7 ${card.cardClass} transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(45,38,80,0.12)]`}
            >
              <div className="mb-6 flex min-h-[28px] items-center justify-between gap-3">
                <span
                  className="text-[14px] font-semibold text-[#4A4756]"
                  style={{ fontFamily: "'Satoshi', sans-serif" }}
                >
                  {card.name}
                </span>
                {card.highlight ? (
                  <span
                    className="rounded-full bg-[#FFE8A8] px-3 py-1 text-[12px] font-semibold text-[#5A4700]"
                    style={{ fontFamily: "'Satoshi', sans-serif" }}
                  >
                    {card.highlight}
                  </span>
                ) : null}
              </div>

              <h3
                className="text-[30px] leading-none tracking-[-0.8px] text-[#14121C]"
                style={{ fontFamily: "'Satoshi', sans-serif" }}
              >
                {card.quote}
              </h3>
              <p
                className="mt-1 text-[13px] text-[#6B667A]"
                style={{ fontFamily: "'Satoshi', sans-serif" }}
              >
                {card.quoteLabel}
              </p>

              <p
                className="mt-4 text-[21px] font-semibold leading-[1.25] text-[#171520]"
                style={{ fontFamily: "'Satoshi', sans-serif" }}
              >
                {card.subtitle}
              </p>
              <p
                className="mt-2 text-[14px] leading-[1.6] text-[#5D5A69]"
                style={{ fontFamily: "'Satoshi', sans-serif" }}
              >
                {card.description}
              </p>

              <button
                type="button"
                className={`mt-6 w-full rounded-[50px] px-4 py-3 text-[14px] font-semibold transition-colors ${card.actionClass}`}
                style={{ fontFamily: "'Satoshi', sans-serif" }}
              >
                {card.buttonText}
              </button>

              <div className="mt-5 border-t border-[#D6D3E8] pt-4">
                <p
                  className="mb-3 text-[13px] font-semibold text-[#565162]"
                  style={{ fontFamily: "'Satoshi', sans-serif" }}
                >
                  What&apos;s included:
                </p>
                <div className="space-y-2.5">
                  {card.features.map((feature) => (
                    <CheckRow key={`${card.name}-${feature}`} label={feature} />
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
