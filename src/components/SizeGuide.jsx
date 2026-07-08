import { motion } from "framer-motion";

const sizes = [
  { size: "S", chest: "38", length: "27" },
  { size: "M", chest: "40", length: "28" },
  { size: "L", chest: "42", length: "29" },
  { size: "XL", chest: "44", length: "30" },
  { size: "XXL", chest: "46", length: "31" },
];

export default function SizeGuide() {
  return (
    <section id="size" className="relative py-24 md:py-32 bg-surface">
      <div className="max-w-5xl mx-auto px-5 md:px-8">
        <div className="text-center mb-14">
          <span className="font-mono text-xs tracking-[0.25em] text-rust uppercase">
            Fit Reference
          </span>
          <h2 className="font-display text-[clamp(2.2rem,5vw,3.8rem)] leading-[0.9] mt-3">
            SIZE GUIDE.
          </h2>
          <p className="text-stoneLight mt-4 max-w-md mx-auto">
            All SBC tees are oversized-fit, heavyweight cotton. Measurements in inches, laid flat.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="overflow-x-auto border border-white/10"
        >
          <table className="w-full text-left border-collapse min-w-[480px]">
            <thead>
              <tr className="bg-card border-b border-white/10">
                <th className="font-mono text-xs uppercase tracking-widest text-rust px-6 py-4">Size</th>
                <th className="font-mono text-xs uppercase tracking-widest text-stoneLight px-6 py-4">Chest Width</th>
                <th className="font-mono text-xs uppercase tracking-widest text-stoneLight px-6 py-4">Body Length</th>
              </tr>
            </thead>
            <tbody>
              {sizes.map((s, i) => (
                <tr
                  key={s.size}
                  className={`border-b border-white/5 ${i % 2 === 0 ? "bg-transparent" : "bg-card/40"}`}
                >
                  <td className="font-display text-xl px-6 py-4 text-bone">{s.size}</td>
                  <td className="px-6 py-4 text-stoneLight font-mono text-sm">{s.chest}"</td>
                  <td className="px-6 py-4 text-stoneLight font-mono text-sm">{s.length}"</td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        <p className="text-center text-stone text-xs font-mono mt-6 uppercase tracking-widest">
          Between sizes? Size up for the true SBC oversized fit.
        </p>
      </div>
    </section>
  );
}
