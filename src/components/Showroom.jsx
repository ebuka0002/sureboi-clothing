import { useState } from "react";
import { motion } from "framer-motion";
import { products } from "../data/products";

export default function Showroom() {
  const [filter, setFilter] = useState("All");
  const tags = ["All", ...new Set(products.map((p) => p.tag))];
  const shown = filter === "All" ? products : products.filter((p) => p.tag === filter);

  return (
    <section id="showroom" className="relative py-24 md:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="font-mono text-xs tracking-[0.25em] text-rust uppercase">
              The Showroom
            </span>
            <h2 className="font-display text-[clamp(2.2rem,5vw,3.8rem)] leading-[0.9] mt-3">
              CURRENT DROP.
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {tags.map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors border ${
                  filter === t
                    ? "bg-rust border-rust text-bone"
                    : "border-white/15 text-stoneLight hover:border-rust hover:text-bone"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {shown.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: (i % 8) * 0.05 }}
              className="group relative bg-card border border-white/5 overflow-hidden"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-black/40">
                <img
                  src={p.img}
                  alt={p.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
                  <div className="w-16 h-16 rounded-full border-2 border-rust bg-ink/80 backdrop-blur-sm flex items-center justify-center rotate-[-12deg]">
                    <span className="font-display text-rust text-[10px] tracking-wider text-center leading-tight">
                      SBC<br/>PRE-ORDER
                    </span>
                  </div>
                </div>

                <span className="absolute top-3 left-3 font-mono text-[10px] tracking-widest bg-ink/80 text-stoneLight px-2 py-1 uppercase">
                  {p.batch}
                </span>
              </div>

              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-black text-sm uppercase tracking-wide leading-tight">{p.name}</p>
                    <p className="font-mono text-[11px] text-stone mt-1">{p.tag} · {p.color}</p>
                  </div>
                  <p className="font-mono text-sm text-rust font-bold whitespace-nowrap">{p.price}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
