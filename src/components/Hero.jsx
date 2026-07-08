import { motion } from "framer-motion";
import Stamp from "./Stamp";
import monkeyTee from "../assets/monkey-tee.webp";
import blessingTee from "../assets/blessing-blue-tee.webp";

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden">
      {/* backdrop texture */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-rust/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[30rem] h-[30rem] rounded-full bg-rust/5 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-8 grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center relative">
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="h-px w-10 bg-rust" />
            <span className="font-mono text-xs tracking-[0.25em] text-stoneLight uppercase">
              BN: 2509294 — Yaba, Lagos
            </span>
          </motion.div>

          <h1 className="font-display leading-[0.85] tracking-tight mb-6">
            <motion.span
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="block text-[clamp(3rem,9vw,6.5rem)] text-bone"
            >
              REDEFINED
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.45, duration: 0.6 }}
              className="block text-[clamp(3rem,9vw,6.5rem)] text-outline"
            >
              PREMIUM.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.75, duration: 0.5 }}
            className="text-stoneLight text-base md:text-lg max-w-md mb-9 leading-relaxed"
          >
            Heavyweight graphic tees, dropped in small batches and made to order.
            Every piece carries the mark — proof it was made for you, not the rack.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.5 }}
            className="flex flex-wrap items-center gap-4"
          >
            <a
              href="#preorder"
              className="bg-rust hover:bg-rustDeep transition-colors text-bone font-bold uppercase tracking-widest text-sm px-7 py-4"
            >
              How To Pre-Order
            </a>
            <a
              href="#showroom"
              className="border border-white/25 hover:border-rust transition-colors text-bone font-bold uppercase tracking-widest text-sm px-7 py-4"
            >
              Enter Showroom
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="flex items-center gap-8 mt-12 font-mono text-xs text-stone uppercase tracking-widest"
          >
            <span>98 Drops</span>
            <span className="w-1 h-1 rounded-full bg-stone" />
            <span>2,577 Sure Bois</span>
            <span className="w-1 h-1 rounded-full bg-stone" />
            <span>Lagos Made</span>
          </motion.div>
        </div>

        <div className="relative flex items-center justify-center h-[420px] md:h-[560px]">
          <motion.img
            src={blessingTee}
            alt="SBC Blessing tee"
            initial={{ opacity: 0, y: 40, rotate: -4 }}
            animate={{ opacity: 1, y: 0, rotate: -4 }}
            transition={{ delay: 0.4, duration: 0.7, ease: "easeOut" }}
            className="absolute w-44 md:w-64 rounded-sm shadow-2xl shadow-black/60 left-0 top-6 hidden sm:block"
          />
          <motion.img
            src={monkeyTee}
            alt="SBC Blue Ape tee"
            initial={{ opacity: 0, y: 40, rotate: 5 }}
            animate={{ opacity: 1, y: 0, rotate: 5 }}
            transition={{ delay: 0.55, duration: 0.7, ease: "easeOut" }}
            className="absolute w-48 md:w-72 rounded-sm shadow-2xl shadow-black/60 right-0 bottom-2"
          />
          <Stamp
            size={150}
            animateIn
            className="absolute z-20 drop-shadow-[0_0_30px_rgba(200,30,30,0.35)]"
          />
        </div>
      </div>
    </section>
  );
}
