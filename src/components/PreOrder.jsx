import { motion } from "framer-motion";

const steps = [
  {
    n: "01",
    title: "Pick your piece",
    body: "Browse the current showroom drop and choose the design, colour, and size you want.",
  },
  {
    n: "02",
    title: "Message the showroom",
    body: "Send the product name, size, and quantity via WhatsApp or Instagram DM to lock your order into the batch.",
  },
  {
    n: "03",
    title: "Confirm & pay",
    body: "We confirm availability, send payment details, and your slot is secured once payment clears.",
  },
  {
    n: "04",
    title: "Made & delivered",
    body: "Your piece is cut and printed for this batch, then delivered or ready for pickup at Tejuosho, Yaba.",
  },
];

export default function PreOrder() {
  return (
    <section id="preorder" className="relative py-24 md:py-32 bg-ink border-y border-white/5">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="mb-16 max-w-xl">
          <span className="font-mono text-xs tracking-[0.25em] text-rust uppercase">
            How It Works
          </span>
          <h2 className="font-display text-[clamp(2.2rem,5vw,3.8rem)] leading-[0.9] mt-3">
            NOTHING SITS<br/>ON A SHELF.
          </h2>
          <p className="text-stoneLight mt-5 leading-relaxed">
            Every SBC piece is made to order in small batches. No overproduction,
            no dead stock — just tees cut for the people who asked for them.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="relative pl-6 border-l-2 border-rust/40"
            >
              <span className="font-display text-4xl text-rust/70 block mb-4">{s.n}</span>
              <h3 className="font-black uppercase tracking-wide text-lg mb-2">{s.title}</h3>
              <p className="text-stoneLight text-sm leading-relaxed">{s.body}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 bg-card border border-white/10 p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div>
            <p className="font-mono text-xs text-rust uppercase tracking-widest mb-2">Pre-Order Shop</p>
            <p className="font-black text-lg md:text-xl">D2079 Main Tejuosho Shopping Complex, Yaba Phase 1, Lagos</p>
          </div>
          <a
            href="https://wa.me/2340000000000"
            target="_blank"
            rel="noreferrer"
            className="bg-rust hover:bg-rustDeep transition-colors text-bone font-bold uppercase tracking-widest text-sm px-7 py-4 whitespace-nowrap"
          >
            Message On WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
