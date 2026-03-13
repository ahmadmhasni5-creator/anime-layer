import { Link } from "react-router";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border-dark bg-background-dark/80 backdrop-blur-md px-6 md:px-10 py-4">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-8">
        <div className="flex items-center gap-12">
          <Link to="/" className="flex items-center gap-3 text-primary">
            <div className="size-6">
              <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M42.4379 44C42.4379 44 36.0744 33.9038 41.1692 24C46.8624 12.9336 42.2078 4 42.2078 4L7.01134 4C7.01134 4 11.6577 12.932 5.96912 23.9969C0.876273 33.9029 7.27094 44 7.27094 44L42.4379 44Z"></path>
              </svg>
            </div>
            <h2 className="text-slate-100 text-xl font-black leading-tight tracking-tighter uppercase">ANIME LAYER</h2>
          </Link>
          <nav className="hidden lg:flex items-center gap-8">
            <Link to="/" className="text-slate-100 hover:text-primary transition-colors text-sm font-bold uppercase tracking-widest">Shop</Link>
            <Link to="/" className="text-slate-100 hover:text-primary transition-colors text-sm font-bold uppercase tracking-widest">New Arrivals</Link>
            <Link to="/collections/hoodies" className="text-slate-100 hover:text-primary transition-colors text-sm font-bold uppercase tracking-widest">Collections</Link>
            <Link to="/" className="text-primary text-sm font-bold uppercase tracking-widest">Sale</Link>
          </nav>
        </div>
        <div className="flex flex-1 justify-end items-center gap-6">
          <label className="hidden md:flex flex-col min-w-40 h-10 max-w-xs relative group">
            <div className="flex w-full flex-1 items-stretch rounded h-full">
              <div className="text-slate-400 flex bg-surface-dark items-center justify-center pl-4 rounded-l">
                <span className="material-symbols-outlined text-xl group-focus-within:text-primary transition-colors">search</span>
              </div>
              <input 
                className="form-input flex w-full min-w-0 flex-1 border-none bg-surface-dark text-slate-100 focus:ring-0 h-full placeholder:text-slate-500 px-4 rounded-r pl-2 text-sm font-normal outline-none" 
                placeholder="Search collection..." 
              />
            </div>
          </label>
          <div className="flex gap-3">
            <Link to="/cart" className="flex items-center justify-center rounded size-10 bg-surface-dark text-slate-100 hover:bg-primary/20 transition-all border border-border-dark group">
              <span className="material-symbols-outlined group-hover:text-primary transition-colors">shopping_cart</span>
            </Link>
            <button className="flex items-center justify-center rounded size-10 bg-surface-dark text-slate-100 hover:bg-primary/20 transition-all border border-border-dark group">
              <span className="material-symbols-outlined group-hover:text-primary transition-colors">person</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
