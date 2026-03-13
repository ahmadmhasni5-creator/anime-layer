import { Link } from "react-router";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border-dark bg-surface-dark py-16 px-6 md:px-10">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3 text-primary">
            <div className="size-6">
              <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M42.4379 44C42.4379 44 36.0744 33.9038 41.1692 24C46.8624 12.9336 42.2078 4 42.2078 4L7.01134 4C7.01134 4 11.6577 12.932 5.96912 23.9969C0.876273 33.9029 7.27094 44 7.27094 44L42.4379 44Z"></path>
              </svg>
            </div>
            <h2 className="text-slate-100 text-xl font-black leading-tight tracking-tighter uppercase">ANIME LAYER</h2>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
            Elevating anime culture through premium heavy-weight streetwear. Designed for the community, by the community.
          </p>
          <div className="flex gap-4">
            <Link to="/" className="text-slate-400 hover:text-primary transition-colors">
              <span className="material-symbols-outlined">public</span>
            </Link>
            <Link to="/" className="text-slate-400 hover:text-primary transition-colors">
              <span className="material-symbols-outlined">alternate_email</span>
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <h4 className="text-slate-100 text-xs font-black uppercase tracking-[0.2em]">Shop</h4>
          <nav className="flex flex-col gap-3">
            <Link to="/collections/hoodies" className="text-slate-400 hover:text-slate-100 text-sm font-medium transition-colors">All Hoodies</Link>
            <Link to="/" className="text-slate-400 hover:text-slate-100 text-sm font-medium transition-colors">Graphic Tees</Link>
            <Link to="/" className="text-slate-400 hover:text-slate-100 text-sm font-medium transition-colors">Outerwear</Link>
            <Link to="/" className="text-slate-400 hover:text-slate-100 text-sm font-medium transition-colors">Limited Drop</Link>
          </nav>
        </div>

        <div className="flex flex-col gap-6">
          <h4 className="text-slate-100 text-xs font-black uppercase tracking-[0.2em]">Support</h4>
          <nav className="flex flex-col gap-3">
            <Link to="/" className="text-slate-400 hover:text-slate-100 text-sm font-medium transition-colors">Shipping & Returns</Link>
            <Link to="/" className="text-slate-400 hover:text-slate-100 text-sm font-medium transition-colors">Sizing Guide</Link>
            <Link to="/" className="text-slate-400 hover:text-slate-100 text-sm font-medium transition-colors">Track Order</Link>
            <Link to="/" className="text-slate-400 hover:text-slate-100 text-sm font-medium transition-colors">Contact Us</Link>
          </nav>
        </div>

        <div className="flex flex-col gap-6">
          <h4 className="text-slate-100 text-xs font-black uppercase tracking-[0.2em]">Newsletter</h4>
          <p className="text-slate-400 text-sm">Join the layer. Get early access to new drops.</p>
          <div className="flex w-full rounded overflow-hidden h-12">
            <input 
              className="bg-background-dark border-none focus:ring-0 flex-1 px-4 py-3 text-sm text-slate-100 outline-none placeholder:text-slate-500" 
              placeholder="Email Address" 
              type="email"
            />
            <button className="bg-primary text-slate-100 font-bold px-6 hover:brightness-110 transition-all uppercase text-[10px] tracking-widest">Join</button>
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto mt-16 pt-8 border-t border-border-dark flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest">© 2024 ANIME LAYER. All rights reserved.</p>
        <div className="flex gap-6">
          <Link to="/" className="text-slate-500 hover:text-slate-300 text-[10px] uppercase font-bold tracking-widest">Privacy Policy</Link>
          <Link to="/" className="text-slate-500 hover:text-slate-300 text-[10px] uppercase font-bold tracking-widest">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
