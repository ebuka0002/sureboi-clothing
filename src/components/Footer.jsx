import Stamp from "./Stamp";

export default function Footer() {
  return (
    <footer className="relative bg-surface border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid md:grid-cols-[1.2fr_1fr_1fr_1fr] gap-10 mb-14">
          <div>
            <Stamp size={64} className="mb-5" />
            <p className="text-stoneLight text-sm leading-relaxed max-w-xs">
              Redefined premium basics, made to order out of Yaba, Lagos.
              Every tee carries the mark.
            </p>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-rust mb-4">Shop</p>
            <ul className="space-y-3 text-sm text-stoneLight">
              <li><a href="#showroom" className="hover:text-bone transition-colors">Showroom</a></li>
              <li><a href="#preorder" className="hover:text-bone transition-colors">How To Pre-Order</a></li>
              <li><a href="#size" className="hover:text-bone transition-colors">Size Guide</a></li>
              <li><a href="#reviews" className="hover:text-bone transition-colors">Reviews</a></li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-rust mb-4">Visit</p>
            <p className="text-sm text-stoneLight leading-relaxed">
              D2079 Main Tejuosho Shopping Complex,<br/>Yaba Phase 1, Lagos, Nigeria
            </p>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-rust mb-4">Contact</p>
            <ul className="space-y-3 text-sm text-stoneLight">
              <li>sureboiclothingapparel@gmail.com</li>
              <li>@sureboiclothing.apparel</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-mono text-[11px] text-stone uppercase tracking-widest">
            © {new Date().getFullYear()} Sure Boi Clothing — BN: 2509294
          </p>
          <p className="font-mono text-[11px] text-stone uppercase tracking-widest">
            Demo build for pitch purposes
          </p>
        </div>
      </div>
    </footer>
  );
}
