import { motion } from "framer-motion";

const reviews = [
  {
    name: "Tomiwa A.",
    tee: "Blessing Tee",
    quote: "Fabric is heavier than I expected for the price. Print hasn't cracked after multiple washes.",
  },
  {
    name: "Chidinma O.",
    tee: "Blue Ape Tee",
    quote: "Ordered a Large for the oversized fit and it landed exactly like the showroom photos.",
  },
  {
    name: "Emeka U.",
    tee: "Na Grace Tee",
    quote: "Pickup at Tejuosho was fast once payment cleared. Straight to the point, no wahala.",
  },
  {
    name: "Bisola F.",
    tee: "Lagos Tee",
    quote: "The stitching on the neckline held up better than tees twice the price I've bought before.",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="relative py-24 md:py-32 bg-ink">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="mb-14">
          <span className="font-mono text-xs tracking-[0.25em] text-rust uppercase">
            From The Sure Bois
          </span>
          <h2 className="font-display text-[clamp(2.2rem,5vw,3.8rem)] leading-[0.9] mt-3">
            2,577 AND<br/>COUNTING.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-card border border-white/5 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 mb-4 text-rust">
                  {"★★★★★".split("").map((s, idx) => (
                    <span key={idx}>{s}</span>
                  ))}
                </div>
                <p className="text-stoneLight text-sm leading-relaxed mb-6">"{r.quote}"</p>
              </div>
              <div className="pt-4 border-t border-white/5">
                <p className="font-black text-sm uppercase">{r.name}</p>
                <p className="font-mono text-[11px] text-stone mt-0.5">{r.tee}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
