import { motion } from "framer-motion";

export default function Stamp({ size = 96, className = "", animateIn = false, spin = false }) {
  return (
    <motion.div
      className={`relative shrink-0 ${className}`}
      style={{ width: size, height: size }}
      initial={animateIn ? { scale: 2.2, opacity: 0, rotate: -18 } : false}
      animate={animateIn ? { scale: 1, opacity: 1, rotate: -8 } : {}}
      transition={{ type: "spring", stiffness: 140, damping: 14, delay: 0.15 }}
    >
      <svg
        viewBox="0 0 200 200"
        className={spin ? "animate-[spin_18s_linear_infinite]" : ""}
        style={{ width: "100%", height: "100%" }}
      >
        <defs>
          <path
            id="stampCircle"
            d="M 100,100 m -78,0 a 78,78 0 1,1 156,0 a 78,78 0 1,1 -156,0"
          />
        </defs>
        <circle cx="100" cy="100" r="96" fill="none" stroke="#C81E1E" strokeWidth="2" opacity="0.5" />
        <circle cx="100" cy="100" r="86" fill="#151412" stroke="#C81E1E" strokeWidth="3" />
        <text fill="#C81E1E" fontSize="11" fontFamily="JetBrains Mono, monospace" letterSpacing="3">
          <textPath href="#stampCircle" startOffset="2%">
            SURE BOI CLOTHING • EST. LAGOS •
          </textPath>
        </text>
      </svg>
      <div
        className="absolute inset-0 flex items-center justify-center font-display text-rust"
        style={{ fontSize: size * 0.34, transform: "rotate(-8deg)" }}
      >
        SBC
      </div>
    </motion.div>
  );
}
