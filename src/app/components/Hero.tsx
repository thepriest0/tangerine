/* eslint-disable @next/next/no-img-element */

const heroTexture =
  "https://www.figma.com/api/mcp/asset/b24a4453-4bb3-40f8-9bd1-cc50ee8924fc";
const heroPeople =
  "https://www.figma.com/api/mcp/asset/f0e2e444-8394-487c-9ea6-32f87d38071b";
const heroBlob1 =
  "https://www.figma.com/api/mcp/asset/83c22f30-bfec-491f-9cd8-6e23ca0b9f80";
const heroBlob2 =
  "https://www.figma.com/api/mcp/asset/3a49fa9a-b3bf-4fcd-89b0-d175fbc6f47e";
const compassIcon =
  "https://www.figma.com/api/mcp/asset/05baeae5-8902-43fe-a8a4-8596531f53c1";
const arrowIcon =
  "https://www.figma.com/api/mcp/asset/bc4849fd-98ac-4468-becf-40a20d92d7b7";

export default function Hero() {
  return (
    <section className="relative w-full bg-cream overflow-hidden" style={{ minHeight: "1300px" }}>
      {/* Background texture */}
      <img
        src={heroTexture}
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-60 pointer-events-none"
      />

      {/* Content Container */}
      <div className="relative z-10 flex flex-col items-center pt-24 px-[67px]">
        {/* Tag */}
        <div className="flex items-center gap-2 bg-tag-bg rounded-full px-5 py-2 mb-6">
          <img src={compassIcon} alt="" className="w-5 h-5" />
          <span className="text-[15px] font-medium text-[#333]">
            General Insurance, Subtly Reimagined
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-[72px] leading-[1.1] font-bold text-[#333] text-center max-w-[900px] mb-6">
          Cover What Counts,{" "}
          <span
            className="italic"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Live
          </span>{" "}
          What Matters.
        </h1>

        {/* Subtitle */}
        <p className="text-[18px] leading-relaxed text-muted text-center max-w-[630px] mb-10">
          From motor to fire to marine and beyond — Tangerine General Insurance
          protects your assets, your business, and your peace of mind. Smart,
          simple coverage built for real life.
        </p>

        {/* CTA Buttons */}
        <div className="flex items-center gap-4 mb-16">
          <button
            className="flex items-center gap-3 px-8 py-4 rounded-full text-[16px] font-medium text-[#333] border-0"
            style={{
              background:
                "radial-gradient(circle at 30% 30%, white 0%, #FFE4BF 40%, #FF9100 100%)",
            }}
          >
            Get a Quote
            <img src={arrowIcon} alt="" className="w-6 h-6" />
          </button>
          <button className="flex items-center gap-3 px-8 py-4 rounded-full text-[16px] font-medium text-[#333] border border-[#333]/20 bg-white/50 backdrop-blur-sm hover:bg-white/80 transition-colors">
            Explore Coverage Options
            <img src={arrowIcon} alt="" className="w-6 h-6" />
          </button>
        </div>

        {/* Hero Image Section */}
        <div className="relative w-full max-w-[1400px] h-[700px]">
          {/* Orange blob shapes */}
          <img
            src={heroBlob1}
            alt=""
            className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[1100px] pointer-events-none"
          />
          <img
            src={heroBlob2}
            alt=""
            className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[900px] pointer-events-none"
          />
          {/* People image */}
          <img
            src={heroPeople}
            alt="Happy customers"
            className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[850px] object-contain"
          />
        </div>
      </div>
    </section>
  );
}
