import { Link } from "react-router";

export function Home() {
  return (
    <main>
      <div className="bg-primary text-white py-2 overflow-hidden whitespace-nowrap border-b border-primary/20">
        <div className="animate-[marquee_20s_linear_infinite] flex gap-12 items-center w-max">
          <span className="text-xs font-bold tracking-widest uppercase">Free Shipping on Orders Above Rs 2000</span>
          <span className="text-xs font-bold tracking-widest uppercase">New Arrivals Every Week</span>
          <span className="text-xs font-bold tracking-widest uppercase">Easy Returns</span>
          <span className="text-xs font-bold tracking-widest uppercase">Free Shipping on Orders Above Rs 2000</span>
          <span className="text-xs font-bold tracking-widest uppercase">New Arrivals Every Week</span>
          <span className="text-xs font-bold tracking-widest uppercase">Easy Returns</span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative h-[85vh] w-full overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ backgroundImage: "linear-gradient(to right, rgba(10,5,6,0.9) 20%, rgba(10,5,6,0.2) 100%), url('https://lh3.googleusercontent.com/aida-public/AB6AXuCD9lBuwfXupBxPW7l_usQ8fpASga5cfMUVXilesqTCcGR1fbcSqPFyTnbVQYdUCWrG3-QuIz3BiNU22aIZ1BYfjDhayKvrKxQ7Cg6rz1oalvU8XqTuVamxtZYosm-4xOs0c5V7gIDLdIuSLNzs2Y805pcGEdxIGMyOkEqHxhsUdNiqlLRoqFdHRZsrfxU4t8lYEJ788mrLppNovkvkoPZxbEUKlRV6KEhGBbUYbQREDK76U6S9lPqVdnSUr5_YhMSj0gnYhc5dJEI')" }}
        ></div>
        <div className="relative max-w-7xl mx-auto px-4 h-full flex flex-col justify-center items-start">
          <span className="bg-primary text-white text-[10px] font-black uppercase tracking-[0.3em] px-3 py-1 mb-6">Drop 01 // 2024</span>
          <h2 className="text-6xl md:text-8xl font-black text-white leading-none tracking-tighter mb-6 uppercase">
            New <span className="text-primary italic">Collection</span><br/>Has Arrived
          </h2>
          <p className="text-slate-300 text-lg md:text-xl max-w-lg mb-10 font-medium">
            High-street fashion inspired by neo-tokyo aesthetics. Elevate your urban style with our latest drops.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/collections/hoodies" className="bg-primary hover:bg-primary/90 text-white px-10 py-4 font-black uppercase tracking-widest text-sm transition-all flex items-center gap-2">
              Shop Now <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
            <Link to="/collections/hoodies" className="bg-transparent border-2 border-white hover:bg-white hover:text-background-dark text-white px-10 py-4 font-black uppercase tracking-widest text-sm transition-all">
              Explore Collection
            </Link>
          </div>
        </div>
      </section>

      {/* Features Strip */}
      <section className="bg-neutral-dark border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-center gap-4 justify-center">
            <span className="material-symbols-outlined text-primary text-3xl">verified_user</span>
            <span className="text-sm font-bold uppercase tracking-wider">100% Original Products</span>
          </div>
          <div className="flex items-center gap-4 justify-center border-y md:border-y-0 md:border-x border-white/10 py-4 md:py-0">
            <span className="material-symbols-outlined text-primary text-3xl">payments</span>
            <span className="text-sm font-bold uppercase tracking-wider">Cash on Delivery</span>
          </div>
          <div className="flex items-center gap-4 justify-center">
            <span className="material-symbols-outlined text-primary text-3xl">local_shipping</span>
            <span className="text-sm font-bold uppercase tracking-wider">Fast Delivery Across Pakistan</span>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h3 className="text-3xl font-black uppercase tracking-tighter italic"><span className="text-primary">01.</span> Shop by Category</h3>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link to="/collections/hoodies" className="group relative aspect-[3/4] overflow-hidden bg-neutral-dark">
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 opacity-70" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCG6P8N20u0U3MNk6speVlEyRkAXCtpxBb3befEOXWCAgKbUNIfR8BJDjbkB9zdSsWxKGPXrv_rUuIw_JIJSpoSylPXy1LZWh2yp_IPdrwrnhgG83fpzHKFZ58Oelivs9jzjhWhsbmja7v5i_OqKraNI_pUA9JRFm39VN08-F_0uq2U_k9QNPyYDzzAoS1fE7PDKiZtialIEg91ieDSiNlZ9ZbY5mndsmJ6ammtChBaCuaMwgfeXeB02ZpO4uv0E2WCW6Hqubim_WQ')" }}></div>
            <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6">
              <h4 className="text-xl font-black uppercase tracking-widest text-white group-hover:text-primary transition-colors">Hoodies</h4>
            </div>
          </Link>
          <Link to="/collections/hoodies" className="group relative aspect-[3/4] overflow-hidden bg-neutral-dark">
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 opacity-70" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBLy-1qz2Rgz55CE0kPgtt8pGS7KI2TUFbT6lMldrhiJXou48UNYXKo2H6c8lxJnlzrQ9kmF0ieWZxMAUWJe8q0wsJUMJjL2AiEODJJFk19v4JOsSFBdVvZHAi4AXjMOHXfRrOGFv_34Zpx2OFw0ibPd3lW_s6n6z7VIW8TSrEdpruWK9RJ-OK7BDI0rmuFWP_aUDHU-qk-IlznA4PpLehi6SkFSXfBIPpqi3y_FmIbcUmkiOpF0JivwEBK6t9AIr64euSi-sQNSEk')" }}></div>
            <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6">
              <h4 className="text-xl font-black uppercase tracking-widest text-white group-hover:text-primary transition-colors">Jackets</h4>
            </div>
          </Link>
          <Link to="/collections/hoodies" className="group relative aspect-[3/4] overflow-hidden bg-neutral-dark">
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 opacity-70" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBdNxQcyGr7pRVrTOs2-z1qci2A1dn1pY8FEtBxOevQ0aMDn-IH0HQsGxxO2NDZXrGvhwlmXOnNi3Jz1AOFQTtUnLbty5ElE6Kj1wAUuC-LICWPv4dbz3j-A-_2IADgkoJzeierNsJ9FM_fTz8pPhM0K-zYn_9JePT2Tx-S7OXbnP2URLpb-gL0iVMLsKZY4M0uWtbNdrhNo2_g4auHRsD-Kt4WLQV6ui6B51JOAb1QmtB2grlSs6khJ28ymJp43LdNuEamRLJsFT0')" }}></div>
            <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6">
              <h4 className="text-xl font-black uppercase tracking-widest text-white group-hover:text-primary transition-colors">Uppers</h4>
            </div>
          </Link>
          <Link to="/collections/hoodies" className="group relative aspect-[3/4] overflow-hidden bg-neutral-dark">
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 opacity-70" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC4rIlkBJ5BayxXuq81jvYn8JuQD2nTecZ24xAmisO5iQRtxwEVBoYcEhkq8g0w9HhaEnGY26w9ia90uoqVm9I7sECdmN57ncTiYddhny3TtjmYjZuTEV4lgi9_GZ_VPf3nCxn5vSzoOnaIc9ZqUJK64scZkzcXQkkZLd0DVod04c_H1f9mkGW-LFG34_Mh03BLJVlUTAPL3RGQ8JbV17JYbNUagSKCK0q95ev50QIFzwjWWp7xWcnvQ6WRTsXE8_B7ptQRrK4uQIE')" }}></div>
            <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6">
              <h4 className="text-xl font-black uppercase tracking-widest text-white group-hover:text-primary transition-colors">Sweatshirts</h4>
            </div>
          </Link>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="bg-neutral-dark/30 py-20 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h3 className="text-3xl font-black uppercase tracking-tighter italic"><span className="text-primary">02.</span> New Arrivals</h3>
              <p className="text-slate-500 mt-2 font-medium">The latest pieces from our Tokyo Lab.</p>
            </div>
            <Link to="/collections/hoodies" className="text-primary font-bold uppercase tracking-widest text-xs border-b-2 border-primary pb-1 hover:text-white hover:border-white transition-all">View All</Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Product 1 */}
            <Link to="/products/1" className="group flex flex-col gap-4">
              <div className="relative aspect-[3/4] overflow-hidden bg-neutral-dark">
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBNf_OFwxSnIp9dpMoQxgdSKSktEDzxDZpp80Nr5ZPQvaU0WGAv03cAYWGIrbjwK3a_eMsnDpf6nilRfJavjqFYCvF_KtCjyD8R3XVN72lt3cLgkdiYYdWFcaE9wuE-JRzRdcFSinc_ctqzATI0ZRiWE835unr9Un7PxdM3ZTcGwPFxkcm0zuELq2eYfuIW9Rk1EpOYxYpPyjLicoAueZMzWCoMhe0o0zIgdSFFNYzEOF8Hxe7XYtofwk48h2Wc2UdtLEz9rCeudv0')" }}></div>
                <span className="absolute top-4 left-4 bg-primary text-white text-[10px] font-bold px-2 py-1 uppercase">New Drop</span>
                <button className="absolute bottom-4 right-4 bg-background-dark p-2 rounded-full shadow-xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all text-white">
                  <span className="material-symbols-outlined">add_shopping_cart</span>
                </button>
              </div>
              <div>
                <h4 className="font-bold text-sm md:text-base uppercase group-hover:text-primary transition-colors">Electric Red Hoodie</h4>
                <p className="text-primary font-black mt-1">Rs 2,500</p>
              </div>
            </Link>
            
            {/* Product 2 */}
            <Link to="/products/2" className="group flex flex-col gap-4">
              <div className="relative aspect-[3/4] overflow-hidden bg-neutral-dark">
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB70I39-h0CaATMm4nLr4bmpEx25esjZVY8QLcsb7IbEf3ive8XLk6IFwZYhwjXn9utrwjdDgqIp9EeUTd9aWtaeaCbrE5aQwBpNyyI9WIIUkRM-GUWK5FSe5w22AJ4uwrfUcPk58Za2QO5nymAc42ftf-Q6rAIWYTlkPplHN8raeQQxVnyO99vhOMulNaxm-DXp6LtNHLkpWg7LktOF7gdXPvxgjaDdvk_85BEoC4ufGgFLUYX2aGnmCcML3Kg7V4mv96RL1J9xVQ')" }}></div>
                <button className="absolute bottom-4 right-4 bg-background-dark p-2 rounded-full shadow-xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all text-white">
                  <span className="material-symbols-outlined">add_shopping_cart</span>
                </button>
              </div>
              <div>
                <h4 className="font-bold text-sm md:text-base uppercase group-hover:text-primary transition-colors">Cyber Jacket</h4>
                <p className="text-primary font-black mt-1">Rs 4,500</p>
              </div>
            </Link>

            {/* Product 3 */}
            <Link to="/products/3" className="group flex flex-col gap-4">
              <div className="relative aspect-[3/4] overflow-hidden bg-neutral-dark">
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCa3lYJhkiL3henKoTzUqllSUyap4RuOq1D8Km9lM9RU0LvL3r9SMFz4yzitupwZ0MPULsjYD6q_--90K_DJ0fp_FokHhQHnR1weSkQnSm5c864baW6SZrgUqoDCTd69yREOnT7sfbIm5Gb6pSdWza7JSHxVfRtc3xd-JegG3tEHng-3T7TD7B3rfBo_ZRzT2HKS4kafpKPX3oYMTsS13hNOMgklqoV7oj-Mp1nIV1MfbCCNHelHlwYl9F0AA-dasOsOayiAfzP8yE')" }}></div>
                <button className="absolute bottom-4 right-4 bg-background-dark p-2 rounded-full shadow-xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all text-white">
                  <span className="material-symbols-outlined">add_shopping_cart</span>
                </button>
              </div>
              <div>
                <h4 className="font-bold text-sm md:text-base uppercase group-hover:text-primary transition-colors">Ninja Sweatshirt</h4>
                <p className="text-primary font-black mt-1">Rs 3,200</p>
              </div>
            </Link>

            {/* Product 4 */}
            <Link to="/products/4" className="group flex flex-col gap-4">
              <div className="relative aspect-[3/4] overflow-hidden bg-neutral-dark">
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBm6UENshcQebXlx-ou_qxZvilvp5LcHEcvYHtXAaq5bVo8xitRrMP74ny_StwtVnWw0IqCo7KQacHLYzR6BNtKsO603ZgQX34tvdAt90ySYhcBbPfbF4VC5AUR-8ecVxW-lDJG1bwrjQSmYILS2wL9Tg4PowEcD_Dx2fXn6ITIGV1QhiKWF6dUlEbOSZORseicOQX26zc_NZdguvMsPeu2ThekDdGAgscAyTUTpILCuCKVrwsjlTmaV7gnrofcNoFD-u-KiLRdsLM')" }}></div>
                <button className="absolute bottom-4 right-4 bg-background-dark p-2 rounded-full shadow-xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all text-white">
                  <span className="material-symbols-outlined">add_shopping_cart</span>
                </button>
              </div>
              <div>
                <h4 className="font-bold text-sm md:text-base uppercase group-hover:text-primary transition-colors">Mecha Upper</h4>
                <p className="text-primary font-black mt-1">Rs 3,800</p>
              </div>
            </Link>

            {/* Product 5 */}
            <Link to="/products/5" className="group flex flex-col gap-4">
              <div className="relative aspect-[3/4] overflow-hidden bg-neutral-dark">
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDJ48QcLo_BqfoxVh2x-w-4S9cYb7Yjop2HAU_vCpqVxY2WOE1p6Ibw_NKSq7UJHQhJX-qJ_05Nye0otqi-7Bd37MCezttCY8QmPNFV9sjd39bAR9QPqeAs3EXaz_KAybA3cPtKIiQJ-qVEB8DAwwilRkWZr2OVs1i_O92OUDy-plJ1H21lC4pikLUgonL9ln1XJ2AOfWypmD0Zn4X1d7HrFNp-Ro0mQtaAIpWwuNOH4SA42nPL2N2UxJS9dNJ3MDrdLfAJLyXg0bw')" }}></div>
                <button className="absolute bottom-4 right-4 bg-background-dark p-2 rounded-full shadow-xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all text-white">
                  <span className="material-symbols-outlined">add_shopping_cart</span>
                </button>
              </div>
              <div>
                <h4 className="font-bold text-sm md:text-base uppercase group-hover:text-primary transition-colors">Urban Hoodie</h4>
                <p className="text-primary font-black mt-1">Rs 2,800</p>
              </div>
            </Link>

            {/* Product 6 */}
            <Link to="/products/6" className="group flex flex-col gap-4">
              <div className="relative aspect-[3/4] overflow-hidden bg-neutral-dark">
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDB4E18DUix8YlwUqAdGfbL8rrmgp7u35Pr8csbBBT_FkS5HaU2Ptq1XDxlhrwwqfsu5M5WasimCmVOWnRrXqFHhI9Vj0X0ha1f6xB5uIyGzceRdiNuQLeOFa6ms3A46GlNhfQpJjJzXKxE_sgVeEmxwQuRh3UPLaooc1uQqcSVbWeurTFEdutKWSo58Z7Je5hL6zunqaa7nsEOsanppBfgtXDw6nhUnOlKt_80PwzKV8iCiLkTQpr3yhsNyK_FUTXCYw6uJg_UXII')" }}></div>
                <button className="absolute bottom-4 right-4 bg-background-dark p-2 rounded-full shadow-xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all text-white">
                  <span className="material-symbols-outlined">add_shopping_cart</span>
                </button>
              </div>
              <div>
                <h4 className="font-bold text-sm md:text-base uppercase group-hover:text-primary transition-colors">Gamer Jacket</h4>
                <p className="text-primary font-black mt-1">Rs 5,000</p>
              </div>
            </Link>

            {/* Product 7 */}
            <Link to="/products/7" className="group flex flex-col gap-4">
              <div className="relative aspect-[3/4] overflow-hidden bg-neutral-dark">
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDHui03Cf4uMSzmSVUbVAKg-upQsCrl6CKYYOw9oKfUaqbZfbnRtk5ZKzp_y_FWBnR1Li4K2LmFXjfF1RM8HxNhyj4RWssPBQsCB0Es57ZAQHWm7zZHkVU5l8P5sJrGeGSRl5cIQtFgwxLQaBg6MuH2dxmh8NOmT901QY3TBl-m5oODCJjoTpWZEsV59oAgmJfCPBilquMZ_mNFFDpogBuX_2IXyqOtH6dW9bmXtJTlArXIux0InnkYpIlR9_gYUUaGsP0oDvI4SE4')" }}></div>
                <button className="absolute bottom-4 right-4 bg-background-dark p-2 rounded-full shadow-xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all text-white">
                  <span className="material-symbols-outlined">add_shopping_cart</span>
                </button>
              </div>
              <div>
                <h4 className="font-bold text-sm md:text-base uppercase group-hover:text-primary transition-colors">Anime Print Sweatshirt</h4>
                <p className="text-primary font-black mt-1">Rs 3,000</p>
              </div>
            </Link>

            {/* Product 8 */}
            <Link to="/products/8" className="group flex flex-col gap-4">
              <div className="relative aspect-[3/4] overflow-hidden bg-neutral-dark">
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDfWxA79GNLJ7OpXbgmGMcLX9lAuZyI7wFLLqZfz2KWSG3NBdv7vVM0hDYwy7bw5ZpATpocQvT6HrcoHturhZijUu2mkQQ4CP38hXQXzweq5bMD39Rps5I-c7SjeIYv4retIIyleLqwBqBSxnmZf6CeBR-3ZhU46cVQkwO05MENciTv47CVUj_dCyzAbvWGiSoa61-IgDHBP-HNV6cDvM02i3E_AN5NyMVqw5AgNFDphDQ9cavMIlKd8Q9nmvgjEkyF7I1QW5QMEC8')" }}></div>
                <button className="absolute bottom-4 right-4 bg-background-dark p-2 rounded-full shadow-xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all text-white">
                  <span className="material-symbols-outlined">add_shopping_cart</span>
                </button>
              </div>
              <div>
                <h4 className="font-bold text-sm md:text-base uppercase group-hover:text-primary transition-colors">Techwear Upper</h4>
                <p className="text-primary font-black mt-1">Rs 3,500</p>
              </div>
            </Link>

          </div>
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="max-w-7xl mx-auto px-4 py-24 text-center">
        <div className="max-w-3xl mx-auto">
          <span className="text-primary font-black uppercase tracking-[0.4em] text-xs">Stay Updated</span>
          <h3 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter mt-4 mb-6">Join the Layer Revolution</h3>
          <p className="text-slate-400 mb-10 text-lg">Get early access to drops, exclusive discounts, and fashion insights directly from our design team.</p>
          <form className="flex flex-col sm:flex-row gap-2" onSubmit={(e) => e.preventDefault()}>
            <input className="flex-1 bg-neutral-dark border-transparent focus:border-primary focus:ring-primary py-4 px-6 uppercase font-bold text-sm tracking-widest outline-none transition-all placeholder:text-slate-500" placeholder="Your email address" type="email" />
            <button className="bg-primary text-white px-10 py-4 font-black uppercase tracking-widest text-sm hover:bg-primary/90 transition-all whitespace-nowrap">Subscribe</button>
          </form>
        </div>
      </section>
    </main>
  );
}
