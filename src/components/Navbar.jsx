import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "Showroom", href: "#showroom" },
  { label: "How To Pre-Order", href: "#preorder" },
  { label: "Size Guide", href: "#size" },
  { label: "Reviews", href: "#reviews" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled ? "bg-ink/90 backdrop-blur-md border-b border-white/10" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between h-20">
        <a href="#top" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full border-2 border-rust flex items-center justify-center font-display text-rust text-sm group-hover:rotate-12 transition-transform duration-300">
            SBC
          </div>
          <span className="font-black text-sm tracking-widest hidden sm:block">
            SURE BOI CLOTHING
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-9">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-xs font-semibold tracking-[0.15em] uppercase text-stoneLight hover:text-rust transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#preorder"
          className="hidden md:inline-flex items-center gap-2 bg-rust hover:bg-rustDeep text-bone text-xs font-bold uppercase tracking-widest px-5 py-3 transition-colors"
        >
          Pre-Order Now
        </a>

        <button
          className="md:hidden text-bone"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <div className="w-7 flex flex-col gap-1.5">
            <span className={`h-0.5 bg-bone transition-transform ${open ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`h-0.5 bg-bone transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`h-0.5 bg-bone transition-transform ${open ? "-rotate-45 -translate-y-2" : ""}`} />
          </div>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-ink border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col px-5 py-6 gap-5">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-sm font-semibold tracking-widest uppercase text-stoneLight"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#preorder"
                onClick={() => setOpen(false)}
                className="bg-rust text-bone text-xs font-bold uppercase tracking-widest px-5 py-3 text-center"
              >
                Pre-Order Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
