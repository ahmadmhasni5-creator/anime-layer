import { Link } from "react-router";

export function Cart() {
  return (
    <main className="flex-1 w-full max-w-[1280px] mx-auto px-6 md:px-16 lg:px-40 py-10 lg:py-16">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Left Side: Cart Items */}
        <div className="flex-[2] flex flex-col gap-8">
          <div className="flex items-baseline justify-between border-b border-border-dark pb-6">
            <h2 className="text-4xl font-black italic uppercase tracking-tighter">Your Haul</h2>
            <span className="text-slate-400 font-medium">3 Items</span>
          </div>

          <div className="flex flex-col gap-1">
            {/* Item 1 */}
            <div className="group flex flex-col sm:flex-row items-start sm:items-center gap-6 p-4 rounded-xl border border-transparent hover:border-primary/20 hover:bg-primary/5 transition-all">
              <div className="relative w-full sm:w-32 aspect-square rounded-lg overflow-hidden bg-surface-dark">
                <img 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" 
                  data-alt="Black anime hoodie with back print" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuChWxhOl4-wTeA-A5_BANjOUQ_r_nhO_xHuEEnrV3dlyeEdb2z83lSfY-2JyXxbQ0XIXjD2VPuQ3T_Drp8o9Jx1jMi-__kA_VEmf76tFvwgV77HqSJ87uhCbLVKjLe586tqBPihvh0giqplJrOsM1nkuNsVJOj_3VSjesgNuI3PFjhRs15qiIUEGHD8hjSVUK69WWGqGzg6p1PuSsAW8qX3t_TgDH0j7cce-WUcxcKdE1PS4zK2AK2ruILP3R0H0Dh3XY9aRMInVFI"
                />
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-bold leading-tight uppercase tracking-tight">Attack on Titan Scout Regiment Hoodie</h3>
                  <button className="text-slate-500 hover:text-primary transition-colors">
                    <span className="material-symbols-outlined">delete</span>
                  </button>
                </div>
                <p className="text-slate-400 text-sm">Size: <span className="text-slate-100 font-bold">L</span> | Color: <span className="text-slate-100 font-bold">Midnight Black</span></p>
                <div className="pt-4 flex items-center justify-between sm:justify-start sm:gap-12">
                  <div className="flex items-center border border-border-dark rounded bg-background-dark">
                    <button className="px-3 py-1 text-slate-400 hover:text-primary transition-colors">-</button>
                    <span className="px-4 py-1 font-bold border-x border-border-dark">1</span>
                    <button className="px-3 py-1 text-slate-400 hover:text-primary transition-colors">+</button>
                  </div>
                  <p className="text-primary font-black text-xl">Rs. 3,500</p>
                </div>
              </div>
            </div>

            {/* Item 2 */}
            <div className="group flex flex-col sm:flex-row items-start sm:items-center gap-6 p-4 rounded-xl border border-transparent hover:border-primary/20 hover:bg-primary/5 transition-all">
              <div className="relative w-full sm:w-32 aspect-square rounded-lg overflow-hidden bg-surface-dark">
                <img 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" 
                  data-alt="White oversized anime graphic tee" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgO-qYjHzZf2Or16r_KwL-chGcsXEefb9FYArbiymBKaCLueXsd7N6Fklms9F5uxVtVFqpNUVXADjbN5vzMVcJzomuRmhgdufEgYWcgHa3UH-28a1qKsqKyAXGy7hyGc4QQhqRLeHRBIUg4UxFgb4jRtERIV9v7RmmA3yeRxBBr6vjtLwD33Lqx_FTcEIu10gP3gW5Pgr8M40xazKl9q5zCLzT0JBjpYn3HRVHOSv7VI5ilJJuQqHm7qxJR4BVEH2ZAxI6N6w9PLU"
                />
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-bold leading-tight uppercase tracking-tight">Jujutsu Kaisen Satoru Gojo Tee</h3>
                  <button className="text-slate-500 hover:text-primary transition-colors">
                    <span className="material-symbols-outlined">delete</span>
                  </button>
                </div>
                <p className="text-slate-400 text-sm">Size: <span className="text-slate-100 font-bold">M</span> | Color: <span className="text-slate-100 font-bold">Ice White</span></p>
                <div className="pt-4 flex items-center justify-between sm:justify-start sm:gap-12">
                  <div className="flex items-center border border-border-dark rounded bg-background-dark">
                    <button className="px-3 py-1 text-slate-400 hover:text-primary transition-colors">-</button>
                    <span className="px-4 py-1 font-bold border-x border-border-dark">2</span>
                    <button className="px-3 py-1 text-slate-400 hover:text-primary transition-colors">+</button>
                  </div>
                  <p className="text-primary font-black text-xl">Rs. 3,600</p>
                </div>
              </div>
            </div>
          </div>

          <Link to="/collections/hoodies" className="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-sm hover:underline transition-all mt-4">
            <span className="material-symbols-outlined text-base">arrow_back</span>
            Continue Shopping
          </Link>
        </div>

        {/* Right Side: Order Summary */}
        <aside className="flex-1">
          <div className="sticky top-28 bg-surface-dark border border-border-dark p-8 rounded-xl shadow-2xl">
            <h3 className="text-2xl font-black uppercase tracking-tight italic mb-8 border-b border-border-dark pb-4">Order Summary</h3>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-slate-400 font-medium">
                <span>Subtotal</span>
                <span className="text-slate-100">Rs. 7,100</span>
              </div>
              <div className="flex justify-between text-slate-400 font-medium">
                <span>Shipping</span>
                <span className="text-green-500 font-bold uppercase tracking-widest text-xs">Free</span>
              </div>
              <div className="pt-4 border-t border-border-dark flex justify-between items-baseline">
                <span className="text-xl font-bold">Total</span>
                <span className="text-3xl font-black text-primary italic">Rs. 7,100</span>
              </div>
            </div>

            <div className="mb-8">
              <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Promo Code</label>
              <div className="flex gap-2">
                <input 
                  className="flex-1 bg-background-dark border border-border-dark rounded text-slate-100 placeholder:text-slate-600 focus:ring-primary focus:border-primary uppercase font-bold px-4 py-2 outline-none" 
                  placeholder="SHINIGAMI20" 
                  type="text"
                />
                <button className="bg-primary px-6 font-black uppercase tracking-widest text-xs hover:brightness-110 transition-all rounded text-white">Apply</button>
              </div>
            </div>

            <button className="w-full bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-widest py-5 rounded-lg text-lg shadow-[0_0_30px_rgba(242,13,59,0.3)] hover:shadow-[0_0_40px_rgba(242,13,59,0.5)] transition-all flex items-center justify-center gap-3">
              Proceed to Checkout
              <span className="material-symbols-outlined">bolt</span>
            </button>

            <div className="mt-10">
              <p className="text-center text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-4">Accepted Payment Methods</p>
              <div className="flex flex-wrap justify-center gap-3">
                <div className="bg-background-dark border border-border-dark px-3 py-1.5 rounded flex items-center gap-2 grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
                  <span className="material-symbols-outlined text-sm">payments</span>
                  <span className="text-[10px] font-black uppercase">COD</span>
                </div>
                <div className="bg-[#1c004d] px-3 py-1.5 rounded flex items-center gap-2 grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
                  <div className="w-4 h-4 bg-white rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                  </div>
                  <span className="text-[10px] font-black uppercase text-white">JazzCash</span>
                </div>
                <div className="bg-[#00c55d] px-3 py-1.5 rounded flex items-center gap-2 grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
                  <span className="material-symbols-outlined text-sm text-white">account_balance_wallet</span>
                  <span className="text-[10px] font-black uppercase text-white">EasyPaisa</span>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
