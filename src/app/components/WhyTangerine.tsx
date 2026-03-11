"use client";
/* eslint-disable @next/next/no-img-element */
import { motion, Variants } from "framer-motion";

// ─── Card 1 illustration assets ──────────────────────────────────────────────
const imgEllipse77_c1 = "/figma/d008be57-068c-4f6b-a95c-706d1d66d1c2.svg";
const imgEllipse79_c1 = "/figma/bb81ca06-29a9-46cb-b80c-b042dbcde1d6.svg";
const imgEllipse80_c1 = "/figma/74ddcefd-489e-4a14-8150-c04ae082f16f.svg";
const imgVector4_c1 = "/figma/4525f487-cb3f-470f-b891-0db1ba9693b5.svg";
const imgVector5_c1 = "/figma/578bf9a2-509b-4501-a2d9-f392fdabab7d.svg";
const imgVector10_c1 = "/figma/a225a56e-b51d-4716-b946-729d17a08afa.svg";
const imgVector3_c1 = "/figma/c3ba23a5-9b2d-4d96-8f3b-4f8de3aee1f5.svg";
const imgVector6_c1 = "/figma/9df739b8-b9a0-4563-855d-dfdf6453e127.svg";
const imgVector7_c1 = "/figma/a0ef2fb1-dda4-44ca-b071-0a6a133dd90b.svg";
const imgVector8_c1 = "/figma/68168bdf-7349-430b-aa4e-e121d523faec.svg";
const imgVector9_c1 = "/figma/ed5ec7c0-9c06-45bb-9a04-cc15ea410600.svg";
const imgVector11_c1 = "/figma/d12505aa-1915-441f-b0a3-a898f307e6dd.svg";
const imgDatapointOuterEllipse_c1 = "/figma/be12f92c-1ee9-4c43-a910-83c763cd6bb4.svg";
const imgDatapointInnerEllipse_c1 = "/figma/ce8312d4-3cb1-49de-af5e-e9d89ce204e3.svg";
const imgDatapointOuterEllipse1_c1 = "/figma/9281ac8b-de9e-414f-8466-5e74c3ead523.svg";
const imgDatapointInnerEllipse1_c1 = "/figma/c9b7cab0-cdcf-4547-9b86-5746bb13603f.svg";
const imgDatapointInnerEllipse2_c1 = "/figma/d7635e18-b894-407c-8794-abacc7f7300b.svg";
const imgBrowserIconContainer_c1 = "/figma/3d34bce1-3ac7-4d93-a986-76c4c76a6429.svg";
const imgFlash_c1 = "/figma/a45c3509-a60c-42f6-a2f3-4fc6bd985178.svg";
const imgVector_c1 = "/figma/ae266337-6f12-4ab0-9f94-4225f404cd6b.svg";
const imgVector1_c1 = "/figma/eafc48be-b1e7-4336-9164-30cdd56a80a5.svg";
const imgMark_c1 = "/figma/2ba451c2-7c58-41a9-a3ef-f2410b024e95.svg";
const imgCursor02_c1 = "/figma/e4b1de61-f3b0-44ed-931d-35b6976c73aa.svg";

// ─── Card 3 illustration assets ──────────────────────────────────────────────
const imgVector9_c3 = "/figma/b4908bf8-72c1-42e0-9b16-5f19cf01c647.png";
const imgVector16_c3 = "/figma/67aa0edf-f7dd-4389-9f6a-9894fbb5f288.png";
const imgVector21_c3 = "/figma/d38d7c55-9c89-4585-abeb-96a72d06509f.png";
const imgEllipse78_c3 = "/figma/007204dc-4e4a-45b4-b7eb-d87d73bd7945.svg";
const imgEllipse79_c3 = "/figma/6618c3b4-b161-4f96-8859-ebbe292e9847.svg";
const imgEllipse80_c3 = "/figma/231c8e68-910e-4a8b-a0f0-4714cda5a97e.svg";
const imgEllipse77_c3 = "/figma/db6d2da1-26d0-4913-90ab-a6bf2a3a144b.svg";
const imgVector_c3 = "/figma/52d3cc8a-180f-490d-9ecb-e53c11126ff5.svg";
const imgVector1_c3 = "/figma/c54a89c1-3d91-46b9-8c1f-7fd5d3ed2661.svg";
const imgVector2_c3 = "/figma/343b3fcb-3a07-43aa-b6eb-4b11cda70dd0.svg";
const imgVector3_c3 = "/figma/2337243d-41e8-4309-8ed8-1ddcf45c3033.svg";
const imgVector4_c3 = "/figma/438b95a9-1d1b-4e6c-b44d-d427faa258dc.svg";
const imgVector5_c3 = "/figma/bb13e449-1438-4a0b-8e49-64dea3fcb181.svg";
const imgVector6_c3 = "/figma/553be16a-6d29-4c95-8ce8-0b1df73cbb26.svg";
const imgVector7_c3 = "/figma/0e4eeb1e-c098-4428-9cb5-d86afe2c7ca2.svg";
const imgVector8_c3 = "/figma/e7997589-920f-408e-9238-019c1c3d10eb.svg";
const imgVector10_c3 = "/figma/c9b69851-4af7-4003-881f-ceedf93947ce.svg";
const imgVector11_c3 = "/figma/6e3f685b-aa84-4e2a-96fd-793a74618937.svg";
const imgVector12_c3 = "/figma/d9b95d7b-03c1-410c-81d1-58ff2bd2a6fc.svg";
const imgVector13_c3 = "/figma/1ee8c0fe-0d10-4259-9fa1-33829150ca62.svg";
const imgVector14_c3 = "/figma/28d89a52-8cc1-4973-b6cf-7b6e9fb9a611.svg";
const imgVector15_c3 = "/figma/cda47cc7-b829-4fa0-b8e7-12c07f84e1bc.svg";
const imgVector17_c3 = "/figma/aa8747c0-cfe9-4104-9b62-783674ee2c6a.svg";
const imgVector18_c3 = "/figma/43c5c93f-8471-4c0f-a7f2-96771b2a95a9.svg";
const imgVector19_c3 = "/figma/5aed746d-bf25-49b3-81b9-4eaed28dc44b.svg";
const imgVector20_c3 = "/figma/64f4a05c-cb99-4abd-a8ca-798c8fa4a648.svg";
const imgVector22_c3 = "/figma/c35aff5d-9cf1-4eb2-b408-570bdcd337dd.svg";
const imgVector23_c3 = "/figma/fec03e6c-229a-446b-8772-04a54ad2b59b.svg";

const v = (px: number) => `calc(${px} * var(--v-scale, 100vw / 1728))`;

// ─── Card 1: Fast Claims illustration ────────────────────────────────────────
function Card1Illustration() {
  return (
    <div
      className="bg-[#fafafa] overflow-clip relative rounded-[14.582px]"
      style={{ width: v(479), height: v(360) }}
    >
      {/* Background ellipses */}
      <div className="absolute" style={{ height: v(154.278), left: 0, top: v(292.85), width: v(234.652) }}>
        <div className="absolute" style={{ inset: `-31.9% -20.97%` }}>
          <img alt="" className="block max-w-none w-full h-full" src={imgEllipse77_c1} />
        </div>
      </div>
      <div className="absolute" style={{ height: v(154.278), left: v(439.45), top: v(292.85), width: v(234.652) }}>
        <div className="absolute" style={{ inset: `-31.9% -20.97%` }}>
          <img alt="" className="block max-w-none w-full h-full" src={imgEllipse77_c1} />
        </div>
      </div>
      <div className="absolute flex items-center justify-center" style={{ height: v(187.214), left: v(9.47), top: v(98.61), width: v(254.848) }}>
        <div style={{ transform: "rotate(8.49deg)", flexShrink: 0 }}>
          <div className="relative" style={{ height: v(154.278), width: v(234.652) }}>
            <div className="absolute" style={{ inset: `-31.9% -20.97%` }}>
              <img alt="" className="block max-w-none w-full h-full" src={imgEllipse79_c1} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex items-center justify-center" style={{ height: v(256.864), left: v(362.54), top: v(60.65), width: v(280.815) }}>
        <div style={{ transform: "rotate(-147.16deg)", flexShrink: 0 }}>
          <div className="relative" style={{ height: v(154.278), width: v(234.652) }}>
            <div className="absolute" style={{ inset: `-31.9% -20.97%` }}>
              <img alt="" className="block max-w-none w-full h-full" src={imgEllipse80_c1} />
            </div>
          </div>
        </div>
      </div>
      {/* Illustration frame — no mask (cross-origin masks fail in browser) */}
      <div
        className="absolute"
        style={{
          height: v(351.171),
          left: `calc(50% + ${v(0.26)})`,
          top: v(-9.11),
          width: v(374.582),
          transform: "translateX(-50%)",
        }}
      >
        {/* Vector graph paths */}
        <div className="absolute" style={{
          height: v(269.231), left: `calc(50% + ${v(7.52)})`, top: `calc(50% + ${v(0.28)})`,
          width: v(284.839), transform: "translate(-50%,-50%)",
        }}>
          <div className="absolute" style={{ inset: "-0.22% -0.21% 0 -0.29%" }}>
            <img alt="" className="block max-w-none w-full h-full" src={imgVector5_c1} />
          </div>
        </div>
        <div className="absolute" style={{
          height: v(160.535), left: `calc(50% - ${v(67.17)})`, top: `calc(50% + ${v(54.63)})`,
          width: v(135.452), transform: "translate(-50%,-50%)",
        }}>
          <div className="absolute" style={{ inset: "-0.52% 0 0 -0.62%" }}>
            <img alt="" className="block max-w-none w-full h-full" src={imgVector10_c1} />
          </div>
        </div>
        <div className="absolute" style={{
          height: v(210.703), left: `calc(50% + ${v(23.69)})`, top: `calc(50% + ${v(27.87)})`,
          width: v(283.724), transform: "translate(-50%,-50%)",
        }}>
          <div className="absolute" style={{ inset: "-0.2% -0.29% 0 -0.25%" }}>
            <img alt="" className="block max-w-none w-full h-full" src={imgVector6_c1} />
          </div>
        </div>
        <div className="absolute" style={{
          height: v(109.253), left: `calc(50% + ${v(59.36)})`, top: `calc(50% - ${v(23.41)})`,
          width: v(439.8), transform: "translate(-50%,-50%)",
        }}>
          <div className="absolute" style={{ inset: "-0.77% 0 0 -0.19%" }}>
            <img alt="" className="block max-w-none w-full h-full" src={imgVector7_c1} />
          </div>
        </div>
        <div className="absolute" style={{
          height: v(146.043), left: `calc(50% + ${v(59.64)})`, top: `calc(50% - ${v(151.06)})`,
          width: v(438.128), transform: "translate(-50%,-50%)",
        }}>
          <div className="absolute" style={{ inset: "0 0 -0.57% -0.19%" }}>
            <img alt="" className="block max-w-none w-full h-full" src={imgVector8_c1} />
          </div>
        </div>
        <div className="absolute" style={{
          height: v(302.118), left: `calc(50% - ${v(45.71)})`, top: `calc(50% - ${v(42.36)})`,
          width: v(278.707), transform: "translate(-50%,-50%)",
        }}>
          <div className="absolute" style={{ inset: "0 -0.3% -0.28% 0" }}>
            <img alt="" className="block max-w-none w-full h-full" src={imgVector9_c1} />
          </div>
        </div>
        <div className="absolute" style={{
          height: v(345.597), left: `calc(50% - ${v(42.36)})`, top: `calc(50% - ${v(36.79)})`,
          width: v(85.842), transform: "translate(-50%,-50%)",
        }}>
          <div className="absolute" style={{ inset: "0 -0.97% -0.15% -0.75%" }}>
            <img alt="" className="block max-w-none w-full h-full" src={imgVector11_c1} />
          </div>
        </div>
        {/* MARK datapoints — outer ellipses */}
        {([
          { l: v(93.64), t: v(31.77), outer: false },
          { l: v(-160.53), t: v(30.66), outer: true },
          { l: v(-71.35), t: v(-2.79), outer: false },
          { l: v(1.11), t: v(31.77), outer: false },
          { l: v(1.11), t: v(-77.48), outer: false },
          { l: v(-115.94), t: v(-77.48), outer: false },
          { l: v(93.65), t: v(-2.79), outer: false },
        ] as { l: string; t: string; outer: boolean }[]).map((pos, i) => (
          <div key={i} className="absolute" style={{
            left: `calc(50% + ${pos.l})`, top: `calc(50% + ${pos.t})`,
            transform: "translate(-50%,-50%)", width: v(13.378), height: v(13.378),
          }}>
            <div className="absolute" style={{ inset: "0 -66.67% -333.33% -66.67%" }}>
              <img alt="" className="block max-w-none w-full h-full"
                src={pos.outer ? imgDatapointOuterEllipse1_c1 : imgDatapointOuterEllipse_c1} />
            </div>
          </div>
        ))}
        {/* Inner ellipses for datapoints */}
        {([
          { l: v(93.65), t: v(31.77), v: "d" },
          { l: v(-160.53), t: v(30.66), v: "1" },
          { l: v(-71.35), t: v(-2.79), v: "d" },
          { l: v(1.12), t: v(31.77), v: "d" },
          { l: v(1.11), t: v(-26.2), v: "2" },
          { l: v(-115.94), t: v(-77.48), v: "1" },
          { l: v(1.12), t: v(-77.48), v: "d" },
          { l: v(93.65), t: v(-2.79), v: "d" },
        ] as { l: string; t: string; v: string }[]).map((pos, i) => (
          <div key={`ie-${i}`} className="absolute" style={{
            left: `calc(50% + ${pos.l})`, top: `calc(50% + ${pos.t})`,
            transform: "translate(-50%,-50%)", width: v(6.689), height: v(6.689),
          }}>
            <img alt="" className="absolute block max-w-none w-full h-full"
              src={pos.v === "2" ? imgDatapointInnerEllipse2_c1 : pos.v === "1" ? imgDatapointInnerEllipse1_c1 : imgDatapointInnerEllipse_c1} />
          </div>
        ))}
        {/* Flash icon */}
        <motion.div
          className="absolute"
          style={{
            left: v(171.13), top: v(130.68), width: v(35.675), height: v(35.675),
          }}
          animate={{ scale: [1, 1.15, 1], rotate: [0, 10, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <img alt="" className="absolute block max-w-none w-full h-full" src={imgFlash_c1} />
        </motion.div>
        {/* Double check mark vectors */}
        <div className="absolute flex items-center justify-center" style={{
          inset: `36.18% 47.55% 60.75% 49.57%`,
        }}>
          <div style={{ transform: "rotate(-17.99deg)", width: v(8.565), height: v(8.565), flexShrink: 0 }}>
            <div className="relative w-full h-full">
              <div className="absolute" style={{ inset: "-19.52%" }}>
                <img alt="" className="block max-w-none w-full h-full" src={imgVector_c1} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex items-center justify-center" style={{
          inset: `45.35% 48.69% 51.67% 48.51%`,
        }}>
          <div style={{ transform: "rotate(165deg)", width: v(8.565), height: v(8.565), flexShrink: 0 }}>
            <div className="relative w-full h-full">
              <div className="absolute" style={{ inset: "-19.52%" }}>
                <img alt="" className="block max-w-none w-full h-full" src={imgVector1_c1} />
              </div>
            </div>
          </div>
        </div>
        {/* Mark + cursor */}
        <div className="absolute" style={{
          left: `calc(50% + ${v(93.65)})`, top: `calc(50% - ${v(77.48)})`,
          transform: "translate(-50%,-50%)", width: v(22.297), height: v(22.297),
        }}>
          <div className="absolute" style={{ inset: "0 -40% -200% -40%" }}>
            <img alt="" className="block max-w-none w-full h-full" src={imgMark_c1} />
          </div>
        </div>
        <div className="absolute" style={{
          left: `calc(50% + ${v(110.37)})`, top: `calc(50% - ${v(60.76)})`,
          transform: "translate(-50%,-50%)", width: v(22.297), height: v(22.297),
        }}>
          <img alt="" className="absolute block max-w-none w-full h-full" src={imgCursor02_c1} />
        </div>
        {/* 500k Claims Paid badge */}
        <motion.div
          className="absolute overflow-hidden"
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          style={{
            backdropFilter: "blur(5.859px)",
            border: `${v(1.672)} solid #fae1af`,
            height: v(44.658),
            left: `calc(50% + ${v(71.09)})`,
            top: `calc(50% - ${v(119.53)})`,
            transform: "translate(-50%,-50%)",
            borderRadius: v(111.483),
            width: v(194.127),
            boxShadow: `${v(5.859)} ${v(5.859)} ${v(18.873)} 0px rgba(43,81,177,0.2), 0px ${v(14.493)} ${v(26.756)} ${v(-17.837)} rgba(0,0,0,0.16)`,
            zIndex: 10,
          }}
        >
          <div className="absolute overflow-hidden" style={{
            backdropFilter: "blur(6.689px)",
            border: `${v(1.672)} solid rgba(255,255,255,0.4)`,
            height: v(35.544),
            left: v(2.88),
            borderRadius: v(111.483),
            top: v(2.88),
            width: v(184.101),
            backgroundImage: "linear-gradient(90deg, rgba(238,238,238,0.67) 0%, rgba(238,238,238,0.67) 100%)",
            boxShadow: `0px ${v(35.675)} ${v(26.756)} ${v(-17.837)} rgba(0,0,0,0.4)`,
          }}>
            <p className="absolute whitespace-nowrap" style={{
              fontFamily: "'Satoshi', sans-serif",
              fontSize: v(15.608),
              lineHeight: `${v(22.297)}`,
              color: "rgba(45,44,44,0.95)",
              textAlign: "right",
              right: v(34),
              top: v(5.02),
            }}>500k Claims Paid</p>
            <div className="absolute" style={{ left: v(150.21), width: v(26.756), height: v(26.756), top: v(2.79) }}>
              <img alt="" className="absolute block max-w-none w-full h-full" src={imgBrowserIconContainer_c1} />
            </div>
          </div>
        </motion.div>
        {/* Bottom progress bars */}
        <div className="absolute" style={{
          bottom: v(17.84),
          height: v(31.215),
          left: `calc(50% + ${v(1.11)})`,
          transform: "translateX(-50%)",
          width: v(298.774),
        }}>
          {[0, v(107.02), v(214.05)].map((left, i) => (
            <div key={i} className="absolute overflow-hidden" style={{
              backdropFilter: "blur(4.718px)",
              border: i === 0 ? `${v(1.672)} solid rgba(255,255,255,0.4)` : undefined,
              background: "white",
              height: v(31.215),
              left: typeof left === "number" && left === 0 ? 0 : left,
              borderRadius: i === 0 ? v(8.919) : v(35.675),
              top: 0,
              width: v(84.727),
              boxShadow: `${v(-13.943)} ${v(17.595)} ${v(42.959)} 0px rgba(43,81,177,0.2)`,
            }}>
              <motion.div className="absolute"
                animate={{ width: ["0%", "100%", "0%"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
                style={{
                  background: "#fd980e",
                  height: v(4.459),
                  left: i === 0 ? v(16.16) : v(17.84),
                  borderRadius: v(1.115),
                  top: i === 0 ? v(11.71) : v(13.38),
                  width: "100%",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


// ─── Card 2: Fully Digital illustration (CSS-reconstructed) ─────────────────
function Card2Illustration() {
  // The illustration is a semicircle radar centered at bottom-center of the 479×360 frame.
  // Arc center: (239.5, 360) — bottom-center edge
  // Orange arc outer radius: ~218px, inner arc (stroke center): ~210px
  // Concentric neumorphic rings radii: 210, 170, 133, 100, 70, 48 px
  // Central orange orb: 68px diameter
  return (
    <div
      className="bg-[#fafafa] overflow-hidden relative rounded-[14.582px]"
      style={{ width: v(479), height: v(360) }}
    >
      {/* Subtle dot grid background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.06) 1.5px, transparent 1.5px)",
          backgroundSize: `${v(9)} ${v(9)}`,
          backgroundPosition: `${v(4.5)} ${v(4.5)}`,
        }}
      />

      {/* Concentric neumorphic rings — clipped at bottom */}
      {[
        { r: 210, bg: "linear-gradient(145deg, rgba(255,255,255,0.85) 30%, rgba(215,215,222,0.65) 100%)", shadow: `${v(8)} ${v(8)} ${v(22)} rgba(0,0,0,0.07), ${v(-5)} ${v(-5)} ${v(14)} rgba(255,255,255,0.95)` },
        { r: 170, bg: "linear-gradient(145deg, rgba(255,255,255,0.9) 30%, rgba(220,220,228,0.6) 100%)", shadow: `${v(6)} ${v(6)} ${v(18)} rgba(0,0,0,0.06), ${v(-4)} ${v(-4)} ${v(11)} rgba(255,255,255,0.95)` },
        { r: 133, bg: "linear-gradient(145deg, rgba(255,255,255,0.95) 30%, rgba(225,225,232,0.55) 100%)", shadow: `${v(5)} ${v(5)} ${v(14)} rgba(0,0,0,0.05), ${v(-3)} ${v(-3)} ${v(9)} rgba(255,255,255,0.95)` },
        { r: 100, bg: "linear-gradient(145deg, rgba(255,255,255,0.97) 30%, rgba(228,228,234,0.5) 100%)", shadow: `${v(4)} ${v(4)} ${v(10)} rgba(0,0,0,0.05), ${v(-3)} ${v(-3)} ${v(7)} rgba(255,255,255,0.95)` },
        { r: 70, bg: "linear-gradient(145deg, #ffffff 30%, rgba(230,230,236,0.6) 100%)", shadow: `${v(3)} ${v(3)} ${v(8)} rgba(0,0,0,0.04), ${v(-2)} ${v(-2)} ${v(6)} rgba(255,255,255,0.95)` },
      ].map(({ r, bg, shadow }, i) => (
        <motion.div
          key={i}
          animate={{ scale: [1, 1.03, 1], opacity: [1, 0.85, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 }}
          className="absolute rounded-full"
          style={{
            width: v(r * 2),
            height: v(r * 2),
            bottom: v(-r + 70),
            left: "50%",
            x: "-50%",
            background: bg,
            boxShadow: shadow,
          }}
        />
      ))}

      {/* Orange semicircle arc — thick stroke, centered at bottom edge */}
      <div
        className="absolute"
        style={{
          width: v(479),
          height: v(479),
          bottom: v(-169.5),
          left: "50%",
          transform: "translateX(-50%)",
          pointerEvents: "none",
        }}
      >
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 479 479"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <linearGradient id="arcGrad2" x1="0" y1="239.5" x2="479" y2="239.5" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FF9100" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#FFB830" stopOpacity="1" />
              <stop offset="100%" stopColor="#FF9100" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          {/* Semicircle arc: large outer radius, only upper half (top 180°) */}
          <path
            d="M 26 239.5 A 213.5 213.5 0 0 1 453 239.5"
            stroke="url(#arcGrad2)"
            strokeWidth="13"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Center orange orb with globe icon */}
      <motion.div
        animate={{ y: [0, -8, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute rounded-full flex items-center justify-center"
        style={{
          width: v(68),
          height: v(68),
          bottom: v(56),
          left: "50%",
          x: "-50%",
          background: "linear-gradient(135deg, #FFD880 0%, #FFAA20 40%, #FF8C00 100%)",
          boxShadow: `0 ${v(6)} ${v(22)} rgba(255,145,0,0.45), inset 0 ${v(2)} ${v(4)} rgba(255,255,255,0.35)`,
          zIndex: 10,
        }}
      >
        <svg width="52%" height="52%" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke="white" strokeWidth="1.5" />
          <path d="M12 3C12 3 9 7 9 12C9 17 12 21 12 21" stroke="white" strokeWidth="1.2" fill="none" />
          <path d="M12 3C12 3 15 7 15 12C15 17 12 21 12 21" stroke="white" strokeWidth="1.2" fill="none" />
          <path d="M3 12H21" stroke="white" strokeWidth="1.2" />
          <path d="M3.5 8H20.5" stroke="white" strokeWidth="1" opacity="0.7" />
          <path d="M3.5 16H20.5" stroke="white" strokeWidth="1" opacity="0.7" />
        </svg>
      </motion.div>
    </div>
  );
}

// ─── Card 3: Human Support illustration ──────────────────────────────────────
function Card3Illustration() {
  return (
    <div
      className="bg-[#fafafa] overflow-clip relative rounded-[14.582px]"
      style={{ width: v(479), height: v(360) }}
    >
      {/* Background ellipses */}
      <div className="absolute" style={{ height: v(154.278), left: v(439.45), top: v(292.85), width: v(234.652) }}>
        <div className="absolute" style={{ inset: "-31.9% -20.97%" }}>
          <img alt="" className="block max-w-none w-full h-full" src={imgEllipse78_c3} />
        </div>
      </div>
      <div className="absolute flex items-center justify-center" style={{ height: v(103.925), left: v(9.47), top: v(181.9), width: v(242.422) }}>
        <div style={{ transform: "rotate(8.49deg)", flexShrink: 0 }}>
          <div className="relative" style={{ height: v(70.068), width: v(234.652) }}>
            <div className="absolute" style={{ inset: "-70.24% -20.97%" }}>
              <img alt="" className="block max-w-none w-full h-full" src={imgEllipse79_c3} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex items-center justify-center" style={{ height: v(256.864), left: v(393.72), top: v(199.59), width: v(280.815) }}>
        <div style={{ transform: "rotate(-147.16deg)", flexShrink: 0 }}>
          <div className="relative" style={{ height: v(154.278), width: v(234.652) }}>
            <div className="absolute" style={{ inset: "-31.9% -20.97%" }}>
              <img alt="" className="block max-w-none w-full h-full" src={imgEllipse80_c3} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute" style={{ height: v(154.937), left: 0, top: v(292.56), width: v(583.291) }}>
        <div className="absolute" style={{ inset: "-31.76% -8.44%" }}>
          <img alt="" className="block max-w-none w-full h-full" src={imgEllipse77_c3} />
        </div>
      </div>
      {/* contents group — children positioned relative to the 479×360 frame */}
      {/* Envelope vectors */}
      <div className="absolute" style={{ inset: "61.45% 0 -2.82% 15.32%" }}>
        <img alt="" className="absolute block max-w-none w-full h-full" src={imgVector_c3} />
      </div>
      <div className="absolute" style={{ inset: "20.37% 0.21% 38.7% 15.79%" }}>
        <img alt="" className="absolute block max-w-none w-full h-full" src={imgVector1_c3} />
      </div>
      <div className="absolute" style={{ inset: "20.37% 0.21% 38.7% 15.79%" }}>
        <img alt="" className="absolute block max-w-none w-full h-full" src={imgVector2_c3} />
      </div>
      <div className="absolute" style={{ inset: "20.37% 0.21% 38.7% 15.79%" }}>
        <div className="absolute" style={{ inset: "-0.42% -0.45%" }}>
          <img alt="" className="block max-w-none w-full h-full" src={imgVector3_c3} />
        </div>
      </div>
      <div className="absolute" style={{ inset: "61.45% 0 13.51% 15.32%" }}>
        <img alt="" className="absolute block max-w-none w-full h-full" src={imgVector4_c3} />
      </div>
      <div className="absolute" style={{ inset: "61.61% 0.14% 13.66% 15.79%" }}>
        <div className="absolute" style={{ inset: "-0.7% -0.4%" }}>
          <img alt="" className="block max-w-none w-full h-full" src={imgVector5_c3} />
        </div>
      </div>
      {/* Group 1 — bottom bubble (Animated wrap) */}
      <motion.div
        className="absolute inset-0"
        animate={{ opacity: [0, 1, 1, 0], y: [15, 0, 0, 15] }}
        transition={{ duration: 6, repeat: Infinity, times: [0, 0.15, 0.85, 1], ease: "easeOut", delay: 1 }}
      >
        {/* Group 1 — bottom bubble */}
        <div className="absolute flex items-center justify-center" style={{ inset: "51.9% 27.65% 28.34% 23.06%" }}>
          <div style={{ flexShrink: 0, height: v(54.059), transform: "rotate(-4.21deg) skewX(-1.01deg)", width: v(233.705) }}>
            <div className="relative w-full h-full">
              <img alt="" className="absolute block max-w-none w-full h-full" src={imgVector6_c3} />
            </div>
          </div>
        </div>
        <div className="absolute flex items-center justify-center" style={{ inset: "51.9% 27.65% 28.34% 23.06%", mixBlendMode: "hard-light" }}>
          <div style={{ flexShrink: 0, height: v(54.059), transform: "rotate(-4.21deg) skewX(-1.01deg)", width: v(233.705) }}>
            <div className="relative w-full h-full">
              <img alt="" className="absolute block max-w-none w-full h-full" src={imgVector7_c3} />
            </div>
          </div>
        </div>
        <div className="absolute flex items-center justify-center" style={{ inset: "51.9% 27.65% 28.34% 23.06%" }}>
          <div style={{ flexShrink: 0, height: v(54.059), transform: "rotate(-4.21deg) skewX(-1.01deg)", width: v(233.705) }}>
            <div className="relative w-full h-full">
              <div className="absolute" style={{ inset: "-1.15% -0.26%" }}>
                <img alt="" className="block max-w-none w-full h-full" src={imgVector8_c3} />
              </div>
            </div>
          </div>
        </div>
        {/* Avatar group 1 */}
        <div className="absolute flex items-center justify-center" style={{ inset: "58.36% 67.9% 31% 24.87%" }}>
          <div style={{ flexShrink: 0, height: v(36.039), transform: "rotate(-4.06deg) skewX(-0.74deg)", width: v(32.628) }}>
            <div className="relative w-full h-full">
              <img alt="" className="absolute block max-w-none w-full h-full" src={imgVector9_c3} />
            </div>
          </div>
        </div>
        <div className="absolute flex items-center justify-center" style={{ inset: "58.36% 67.9% 31% 24.87%", mixBlendMode: "soft-light" }}>
          <div style={{ flexShrink: 0, height: v(36.039), transform: "rotate(-4.06deg) skewX(-0.74deg)", width: v(32.628) }}>
            <div className="relative w-full h-full">
              <img alt="" className="absolute block max-w-none w-full h-full" src={imgVector10_c3} />
            </div>
          </div>
        </div>
        <div className="absolute flex items-center justify-center" style={{ inset: "58.53% 68.01% 31.17% 24.98%" }}>
          <div style={{ flexShrink: 0, height: v(34.913), transform: "rotate(-4.06deg) skewX(-0.74deg)", width: v(31.609) }}>
            <div className="relative w-full h-full">
              <div className="absolute" style={{ inset: "-1.77% -1.96%" }}>
                <img alt="" className="block max-w-none w-full h-full" src={imgVector11_c3} />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
      {/* Group 2 — top bubble (Animated wrap) */}
      <motion.div
        className="absolute inset-0"
        animate={{ opacity: [0, 1, 1, 0], y: [15, 0, 0, 15] }}
        transition={{ duration: 6, repeat: Infinity, times: [0, 0.15, 0.85, 1], ease: "easeOut", delay: 3 }}
      >
        {/* Group 2 — top bubble */}
        <div className="absolute flex items-center justify-center" style={{ inset: "13% 45.53% 68.25% 3.72%" }}>
          <div style={{ flexShrink: 0, height: v(54.659), transform: "rotate(-3.07deg) skewX(-0.65deg)", width: v(241.102) }}>
            <div className="relative w-full h-full">
              <img alt="" className="absolute block max-w-none w-full h-full" src={imgVector12_c3} />
            </div>
          </div>
        </div>
        <div className="absolute flex items-center justify-center" style={{ inset: "13% 45.53% 68.25% 3.72%", mixBlendMode: "hard-light" }}>
          <div style={{ flexShrink: 0, height: v(54.659), transform: "rotate(-3.07deg) skewX(-0.65deg)", width: v(241.102) }}>
            <div className="relative w-full h-full">
              <img alt="" className="absolute block max-w-none w-full h-full" src={imgVector13_c3} />
            </div>
          </div>
        </div>
        <div className="absolute flex items-center justify-center" style={{ inset: "13% 45.53% 68.25% 3.72%" }}>
          <div style={{ flexShrink: 0, height: v(54.659), transform: "rotate(-3.07deg) skewX(-0.65deg)", width: v(241.102) }}>
            <div className="relative w-full h-full">
              <div className="absolute" style={{ inset: "-1.13% -0.26%" }}>
                <img alt="" className="block max-w-none w-full h-full" src={imgVector14_c3} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex items-center justify-center" style={{ inset: "13% 45.53% 68.25% 3.72%" }}>
          <div style={{ flexShrink: 0, height: v(54.659), transform: "rotate(-3.07deg) skewX(-0.65deg)", width: v(241.102) }}>
            <div className="relative w-full h-full">
              <div className="absolute" style={{ inset: "-1.13% -0.26%" }}>
                <img alt="" className="block max-w-none w-full h-full" src={imgVector15_c3} />
              </div>
            </div>
          </div>
        </div>
        {/* Avatar group 2 */}
        <div className="absolute flex items-center justify-center" style={{ inset: "18.49% 86.99% 70.88% 5.56%" }}>
          <div style={{ flexShrink: 0, height: v(36.043), transform: "rotate(-3.94deg) skewX(-0.52deg)", width: v(33.589) }}>
            <div className="relative w-full h-full">
              <img alt="" className="absolute block max-w-none w-full h-full" src={imgVector16_c3} />
            </div>
          </div>
        </div>
        <div className="absolute flex items-center justify-center" style={{ inset: "18.49% 86.99% 70.88% 5.56%", mixBlendMode: "soft-light" }}>
          <div style={{ flexShrink: 0, height: v(36.043), transform: "rotate(-3.94deg) skewX(-0.52deg)", width: v(33.589) }}>
            <div className="relative w-full h-full">
              <img alt="" className="absolute block max-w-none w-full h-full" src={imgVector17_c3} />
            </div>
          </div>
        </div>
        <div className="absolute flex items-center justify-center" style={{ inset: "18.66% 87.11% 71.04% 5.68%" }}>
          <div style={{ flexShrink: 0, height: v(34.917), transform: "rotate(-3.94deg) skewX(-0.52deg)", width: v(32.539) }}>
            <div className="relative w-full h-full">
              <div className="absolute" style={{ inset: "-1.77% -1.9%" }}>
                <img alt="" className="block max-w-none w-full h-full" src={imgVector18_c3} />
              </div>
            </div>
          </div>
        </div>
        {/* Bubble text 1 — top bubble */}
        <div className="absolute flex items-center justify-center" style={{ height: v(36.709), left: v(66), top: v(60.91), width: v(184.637) }}>
          <div style={{ transform: "rotate(-2.73deg)", flexShrink: 0 }}>
            <p style={{
              fontFamily: "'Satoshi', sans-serif",
              fontSize: v(10),
              lineHeight: "normal",
              color: "rgba(51,51,51,0.9)",
              width: v(183.512),
            }}>The Insurance policy is incorrect, I can&apos;t figure out what&apos;s broken.</p>
          </div>
        </div>
      </motion.div>
      {/* Group 3 — middle bubble (tilt right) (Animated wrap) */}
      <motion.div
        className="absolute inset-0"
        animate={{ opacity: [0, 1, 1, 0], y: [15, 0, 0, 15] }}
        transition={{ duration: 6, repeat: Infinity, times: [0, 0.15, 0.85, 1], ease: "easeOut", delay: 5 }}
      >
        {/* Group 3 — middle bubble (tilt right) */}
        <div className="absolute flex items-center justify-center" style={{ inset: "31% 5.14% 47.39% 42%" }}>
          <div style={{ flexShrink: 0, height: v(54.042), transform: "rotate(5.48deg) skewX(0.99deg)", width: v(250.126) }}>
            <div className="relative w-full h-full">
              <img alt="" className="absolute block max-w-none w-full h-full" src={imgVector19_c3} />
            </div>
          </div>
        </div>
        <div className="absolute flex items-center justify-center" style={{ inset: "31% 5.14% 47.39% 42%" }}>
          <div style={{ flexShrink: 0, height: v(54.042), transform: "rotate(5.48deg) skewX(0.99deg)", width: v(250.126) }}>
            <div className="relative w-full h-full">
              <div className="absolute" style={{ inset: "-1.15% -0.25%" }}>
                <img alt="" className="block max-w-none w-full h-full" src={imgVector20_c3} />
              </div>
            </div>
          </div>
        </div>
        {/* Avatar group 3 */}
        <div className="absolute flex items-center justify-center" style={{ inset: "33.89% 48.81% 55.41% 43.86%" }}>
          <div style={{ flexShrink: 0, height: v(35.689), transform: "rotate(5.06deg) skewX(1.35deg)", width: v(32.941) }}>
            <div className="relative w-full h-full">
              <img alt="" className="absolute block max-w-none w-full h-full" src={imgVector21_c3} />
            </div>
          </div>
        </div>
        <div className="absolute flex items-center justify-center" style={{ inset: "33.89% 48.81% 55.41% 43.86%", mixBlendMode: "soft-light" }}>
          <div style={{ flexShrink: 0, height: v(35.689), transform: "rotate(5.06deg) skewX(1.35deg)", width: v(32.941) }}>
            <div className="relative w-full h-full">
              <img alt="" className="absolute block max-w-none w-full h-full" src={imgVector22_c3} />
            </div>
          </div>
        </div>
        <div className="absolute flex items-center justify-center" style={{ inset: "34.05% 48.92% 55.58% 43.98%" }}>
          <div style={{ flexShrink: 0, height: v(34.574), transform: "rotate(5.06deg) skewX(1.35deg)", width: v(31.912) }}>
            <div className="relative w-full h-full">
              <div className="absolute" style={{ inset: "-1.79% -1.94%" }}>
                <img alt="" className="block max-w-none w-full h-full" src={imgVector23_c3} />
              </div>
            </div>
          </div>
        </div>
        {/* Bubble text 2 — middle bubble */}
        <div className="absolute flex items-center justify-center" style={{ height: v(43.95), left: v(250.52), top: v(128.37), width: v(184.543) }}>
          <div style={{ transform: "rotate(4.94deg) skewX(-0.17deg)", flexShrink: 0 }}>
            <p style={{
              fontFamily: "'Satoshi', sans-serif",
              fontSize: v(10),
              lineHeight: "normal",
              color: "rgba(51,51,51,0.9)",
              width: v(182.633),
              height: v(28.334),
            }}>The Insurance policy is incorrect, I can&apos;t figure out what&apos;s broken.</p>
          </div>
        </div>
      </motion.div>
      {/* Bubble text 3 — bottom solved message */}
      <div className="absolute flex items-center justify-center" style={{ height: v(38.169), left: v(159.9), top: v(202.6), width: v(161.226) }}>
        <div style={{ transform: "rotate(-3.67deg)", flexShrink: 0 }}>
          <p style={{
            fontFamily: "'Satoshi', sans-serif",
            fontSize: v(10),
            lineHeight: "normal",
            color: "rgba(51,51,51,0.9)",
            width: v(159.761),
          }}>The problem is solved, the report is correct, thank you!</p>
        </div>
      </div>
    </div>
  );
}

// ─── Main Section ─────────────────────────────────────────────────────────────
export default function WhyTangerine() {
  const cards = [
    {
      illustration: <Card1Illustration />,
      title: "Fast Claims When You Need It Most",
      description: "Your claims are paid fast and transparently, so you can move forward with peace of mind.",
    },
    {
      illustration: <Card2Illustration />,
      title: "Fully Digital, Always Accessible",
      description: "Manage your policies anytime, anywhere no queues, no paperwork, just your phone.",
    },
    {
      illustration: <Card3Illustration />,
      title: "Human Support, Every Step of the Way",
      description: "Whether you're buying or claiming, our support team is here to help real people, not robots.",
    },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="w-full bg-white px-5 pt-12 lg:p-[var(--sec-p)] overflow-hidden"
      style={{ "--sec-p": `${v(120)} ${v(67)} 0` } as React.CSSProperties}
    >
      {/* Section header */}
      <motion.div
        variants={itemVariants}
        className="flex flex-col items-center text-center mx-auto mb-10 lg:mb-[var(--tw-mb)] w-full lg:max-w-[var(--tw-mw)]"
        style={{ "--tw-mw": v(859), "--tw-mb": v(76) } as React.CSSProperties}
      >
        {/* Badge */}
        <div
          className="inline-flex items-center bg-[rgba(255,145,0,0.18)] rounded-full px-4 py-2 lg:px-[var(--b-px)] lg:py-[var(--b-py)] mb-6 lg:mb-[var(--b-mb)]"
          style={{
            border: "1.5px dashed rgba(51,51,51,0.1)",
            "--b-px": v(15),
            "--b-py": v(6),
            "--b-mb": v(24)
          } as React.CSSProperties}
        >
          <span className="font-normal text-[14px] lg:text-[var(--b-fs)] text-[rgba(51,51,51,0.8)] tracking-normal lg:tracking-[-0.32px]" style={{ fontFamily: "'Satoshi', sans-serif", "--b-fs": v(16) } as React.CSSProperties}>
            Why Tangerine General
          </span>
        </div>
        {/* Heading */}
        <h2
          className="font-bold text-[#333] text-[32px] leading-tight lg:text-[var(--h-size)] tracking-tight lg:tracking-[-0.96px] lg:leading-[1.15] text-center mb-6 lg:mb-[var(--h-mb)]"
          style={{
            fontFamily: "'Satoshi', sans-serif",
            "--h-size": v(48),
            "--h-mb": v(24),
          } as React.CSSProperties}
        >
          Insurance that protects all what matters.
        </h2>
        {/* Subtitle */}
        <p className="text-[16px] leading-[24px] lg:text-[var(--p-size)] lg:leading-[var(--p-lh)] font-normal text-[rgba(51,51,51,0.76)] tracking-normal lg:tracking-[-0.44px] text-center max-w-full lg:max-w-[var(--p-mw)]" style={{
          fontFamily: "'Satoshi', sans-serif",
          "--p-size": v(22),
          "--p-lh": v(26),
          "--p-mw": v(859),
        } as React.CSSProperties}>
          Tangerine General Insurance provides comprehensive, reliable, and innovative non-life insurance solutions that protect what matters most to your business and you, maximizing asset protection while minimizing liability exposure.
        </p>
      </motion.div>

      {/* Cards row */}
      <div
        className="flex flex-col lg:flex-row items-center lg:items-stretch gap-8 lg:gap-[var(--cards-gap)] w-full"
        style={{
          "--cards-gap": v(32),
        } as React.CSSProperties}
      >
        {cards.map((card, i) => (
          <motion.div
            key={i}
            variants={itemVariants}
            className="flex flex-col gap-6 lg:gap-[var(--card-gap)] w-full min-w-0 lg:flex-1 p-5 lg:p-[var(--card-p)] rounded-3xl lg:rounded-[var(--card-r)] border-2 lg:border-[length:var(--card-bw)] border-transparent lg:border-transparent"
            style={{
              background: `linear-gradient(white, white) padding-box, linear-gradient(180deg, #f9eddf 0%, rgba(249,237,223,0.15) 100%) border-box`,
              "--card-bw": v(4.557),
              "--card-r": v(20),
              "--card-p": v(22),
              "--card-gap": v(24),
            } as React.CSSProperties}
          >
            {/* Illustration area */}
            <div className="flex items-center justify-center w-full overflow-hidden rounded-[14px] max-lg:[--v-scale:calc((100vw-80px)/479)]">
              {card.illustration}
            </div>
            {/* Text area */}
            <div className="text-center px-2 lg:px-0">
              <h3 className="font-bold text-[#333] text-[20px] lg:text-[var(--c-title)] tracking-normal lg:tracking-[-0.44px] mb-2 lg:mb-[var(--c-mb)]" style={{ fontFamily: "'Satoshi', sans-serif", "--c-title": v(22), "--c-mb": v(8) } as React.CSSProperties}>
                {card.title}
              </h3>
              <p className="font-normal text-[rgba(51,51,51,0.76)] leading-relaxed text-[15px] lg:text-[var(--c-desc)] tracking-normal lg:tracking-[-0.32px] m-0" style={{ fontFamily: "'Satoshi', sans-serif", "--c-desc": v(16) } as React.CSSProperties}>
                {card.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
