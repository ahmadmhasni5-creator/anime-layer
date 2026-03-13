import { Link } from "react-router";

export function Hoodies() {
  const products = [
    {
      id: 1,
      name: "Phantom Horizon Oversized",
      price: "$85.00",
      color: "Jet Black / Silver",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB0uhn9lCTfSp2HxuEtpcKDTaib_7EE_zeqFxkN3XrXzaD2Aqu0giCXUIyPDdxTVrVQskxiQvnvoBlkBvLcMsKBqK3SgtgMwuy7JVuJ6eGEtq2vBNZl9FQiltB-_ACL19EJ8L7lVsUZLlIFKo0LVBDk5r7XjvpiS080hIGIZOOx6k363740HFzmxL63Y84ha-GRUDT919ntHNuKvybCBRY8nmrsK0gLjhJIYQ8g0DcIRyifbf-x37JQemoDbOToEY2WHN8GUH97cRk",
      badge: "New",
      colors: ["bg-black", "bg-slate-400"]
    },
    {
      id: 2,
      name: "Titan Core Pullover",
      price: "$110.00",
      color: "Crimson Red",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB_XJF0xK_2Hi_32y4GdXs5Bsir4qWmP38-hPuBgopJsCauiJWn24B6gFiKbzDBslE-kr-gp45l0L8Sgyp1Jz5aQlXF72HDzU--ONzFjugYYPVWzLBN46TIifFgXakuTtWXzob4mmq2QiKJuHx3uO8ywTd7eoAi7-iyn3WVk83INACCSOPhwjN0a-iD1jGsZKNUFMPtfsb35qwHC8M_gkM1kgZck8fnhMU_PsmBkxjJ8B75c9pI2ck-OkVPW4rY5Lqtzj6ikjQeNKE",
      badge: "Limited Edition",
      colors: ["bg-primary"]
    },
    {
      id: 3,
      name: "Zenith Minimalist V2",
      price: "$75.00",
      color: "Bone White",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDRYkIm72CB49WcNzMXH3mFZD9E96NZESdUigHCadN4adqDc5D0MBKEB47aH3bVUtDX9vsFbY5tYnmzZLRGVBWh5MHcEFoWuj71WCvKIOTJHOrpXlSLE3qwZWJsdvCWr4xL4Yv96Cf5cwD9Kml_auIg7ZEXamFvREVumU5riYqBqdubElqKaXfr4duiVVUd1GhuKFMIqFTAuyCdT6NhRPd8yI4Qto_at00p1TqtNG6sy3imEriVzS96pICnUKAKgphsotobc0Nw20Q",
      colors: ["bg-slate-100"]
    },
    {
      id: 4,
      name: "Cyber District Hoodie",
      price: "$95.00",
      color: "Violet / Neon",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCa3lYJhkiL3henKoTzUqllSUyap4RuOq1D8Km9lM9RU0LvL3r9SMFz4yzitupwZ0MPULsjYD6q_--90K_DJ0fp_FokHhQHnR1weSkQnSm5c864baW6SZrgUqoDCTd69yREOnT7sfbIm5Gb6pSdWza7JSHxVfRtc3xd-JegG3tEHng-3T7TD7B3rfBo_ZRzT2HKS4kafpKPX3oYMTsS13hNOMgklqoV7oj-Mp1nIV1MfbCCNHelHlwYl9F0AA-dasOsOayiAfzP8yE", // Fallback image from earlier
      badge: "New",
      colors: ["bg-purple-900", "bg-black"]
    },
    {
      id: 5,
      name: "Shadow Squad Tactical",
      price: "$120.00",
      color: "Midnight Navy",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB4FbJA8bo9hJ_j6iezmDUv1wF4suENYXLBbFkABgYg162bc39PxDQbV_fgjHLIMY6SOgHBPo6qvS4oAvtNrtvZgGLCgDtDvfDRdNRPh25NHjEAeoY10wfNoCvWdqtEmnOmMuOfFpfa7DH9k392owOIfa_ANy_SqpHyyxq3OWA3I9N4ZqO8takFvxcuue1k_h0OKpw1CS4RnhxwlpXMcabGTPXukWPvKy1Oe055XVg0lIIjmAF0J89-UtNhGmSGl0qpk3mxWNUz_WA",
      colors: ["bg-blue-900"]
    },
    {
      id: 6,
      name: "Drift King Racer Hoodie",
      price: "$80.00",
      color: "Carbon Grey",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBMe5VUVhIWg7DQCcVbdvsrupdR0wh_ocy1M9k6ypuQ6sBkk0ULh1PYSJJExmqyCFfh7PfXq5T-EFAlwG1oFw12AIZbH84P9MXIvkM2CRYj_kDmyHJbddxpT4nw9-RaWFb8KPCE3m0LbEyh1gIhKGEo6jWQ5j6EJ1nClI6V6C_cG_MX85hDYyhy2cLYZNmf_KlE1uDonztxi-sdSPy69NSfO3AA0FGQ__YaLBCWjcEXIN0rLyBfU0jJ1y2tqG6ZSfGP3BxDyN1otKE",
      colors: ["bg-slate-500"]
    }
  ];

  return (
    <main className="max-w-[1440px] mx-auto w-full flex flex-col lg:flex-row gap-8 p-6 md:p-10 flex-1">
      <aside className="w-full lg:w-64 shrink-0 flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-slate-100 text-3xl font-black tracking-tight uppercase">Hoodies</h1>
          <p className="text-slate-400 text-sm font-medium">Streetwear inspired by the classics.</p>
        </div>
        <div className="flex flex-col gap-6">
          <div>
            <h3 className="text-slate-100 text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">filter_list</span> Filters
            </h3>
            <div className="flex flex-col gap-4">
              <div className="border-b border-border-dark pb-4">
                <button className="flex w-full items-center justify-between text-slate-100 py-2 group">
                  <span className="text-sm font-bold uppercase tracking-tighter">Color</span>
                  <span className="material-symbols-outlined group-hover:text-primary transition-colors">expand_more</span>
                </button>
                <div className="flex flex-wrap gap-2 mt-2">
                  <div className="size-6 rounded-full bg-black border border-border-dark cursor-pointer ring-offset-2 ring-offset-background-dark hover:ring-2 ring-primary"></div>
                  <div className="size-6 rounded-full bg-slate-200 border border-border-dark cursor-pointer ring-offset-2 ring-offset-background-dark hover:ring-2 ring-primary"></div>
                  <div className="size-6 rounded-full bg-primary border border-border-dark cursor-pointer ring-offset-2 ring-offset-background-dark hover:ring-2 ring-primary"></div>
                  <div className="size-6 rounded-full bg-blue-900 border border-border-dark cursor-pointer ring-offset-2 ring-offset-background-dark hover:ring-2 ring-primary"></div>
                  <div className="size-6 rounded-full bg-purple-900 border border-border-dark cursor-pointer ring-offset-2 ring-offset-background-dark hover:ring-2 ring-primary"></div>
                </div>
              </div>
              <div className="border-b border-border-dark pb-4">
                <button className="flex w-full items-center justify-between text-slate-100 py-2 group">
                  <span className="text-sm font-bold uppercase tracking-tighter">Size</span>
                  <span className="material-symbols-outlined group-hover:text-primary transition-colors">expand_more</span>
                </button>
                <div className="grid grid-cols-4 gap-2 mt-2">
                  <button className="h-8 border border-border-dark text-xs font-bold hover:bg-primary hover:border-primary transition-all uppercase">S</button>
                  <button className="h-8 border border-border-dark text-xs font-bold hover:bg-primary hover:border-primary transition-all uppercase">M</button>
                  <button className="h-8 border border-border-dark text-xs font-bold hover:bg-primary hover:border-primary transition-all uppercase">L</button>
                  <button className="h-8 border border-primary bg-primary text-xs font-bold uppercase">XL</button>
                </div>
              </div>
              <div className="border-b border-border-dark pb-4">
                <button className="flex w-full items-center justify-between text-slate-100 py-2 group">
                  <span className="text-sm font-bold uppercase tracking-tighter">Price Range</span>
                  <span className="material-symbols-outlined group-hover:text-primary transition-colors">expand_more</span>
                </button>
                <div className="mt-4 px-2">
                  <div className="h-1 bg-border-dark w-full relative">
                    <div className="absolute h-full bg-primary left-0 right-1/4"></div>
                    <div className="absolute size-3 bg-slate-100 rounded-full -top-1 left-0 shadow-lg"></div>
                    <div className="absolute size-3 bg-slate-100 rounded-full -top-1 right-1/4 shadow-lg"></div>
                  </div>
                  <div className="flex justify-between mt-3 text-[10px] font-bold text-slate-400 uppercase">
                    <span>$40</span>
                    <span>$120</span>
                  </div>
                </div>
              </div>
              <div className="pb-4">
                <button className="flex w-full items-center justify-between text-slate-100 py-2 group">
                  <span className="text-sm font-bold uppercase tracking-tighter">Style</span>
                  <span className="material-symbols-outlined group-hover:text-primary transition-colors">expand_more</span>
                </button>
                <div className="flex flex-col gap-2 mt-2">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <div className="size-4 border border-border-dark group-hover:border-primary bg-surface-dark flex items-center justify-center">
                      <div className="size-2 bg-primary"></div>
                    </div>
                    <span className="text-xs text-slate-300 font-medium uppercase tracking-tight">Oversized</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <div className="size-4 border border-border-dark group-hover:border-primary bg-surface-dark"></div>
                    <span className="text-xs text-slate-300 font-medium uppercase tracking-tight">Graphic Print</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <div className="size-4 border border-border-dark group-hover:border-primary bg-surface-dark"></div>
                    <span className="text-xs text-slate-300 font-medium uppercase tracking-tight">Minimalist</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>

      <div className="flex-1">
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-border-dark">
          <div className="flex gap-2">
            <span className="text-slate-400 text-sm font-bold">24 Items Found</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-slate-400 text-xs font-bold uppercase tracking-widest hidden md:inline">Sort By:</span>
            <select className="bg-surface-dark border-border-dark text-slate-100 text-xs font-bold uppercase tracking-widest rounded px-4 py-2 focus:ring-1 focus:ring-primary outline-none">
              <option>Newest First</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Trending</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-6">
          {products.map((product) => (
            <div key={product.id} className="flex flex-col gap-4 group">
              <Link to={`/products/${product.id}`} className="relative aspect-[3/4] bg-surface-dark overflow-hidden rounded-lg block">
                <img 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                  src={product.image} 
                  alt={product.name}
                />
                {product.badge && (
                  <div className="absolute top-4 left-4">
                    <span className="bg-primary text-slate-100 text-[10px] font-black uppercase px-3 py-1 tracking-widest rounded-sm">{product.badge}</span>
                  </div>
                )}
                <button 
                  className="absolute bottom-4 right-4 size-10 bg-primary text-slate-100 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center shadow-xl hover:bg-white hover:text-primary"
                  onClick={(e) => { e.preventDefault(); /* add to cart */ }}
                >
                  <span className="material-symbols-outlined">add_shopping_cart</span>
                </button>
              </Link>
              <div className="flex flex-col gap-1">
                <div className="flex justify-between items-start">
                  <Link to={`/products/${product.id}`} className="text-slate-100 text-sm font-bold uppercase tracking-tighter hover:text-primary transition-colors">
                    {product.name}
                  </Link>
                  <p className="text-primary text-sm font-black">{product.price}</p>
                </div>
                <p className="text-slate-500 text-xs uppercase font-bold tracking-widest">{product.color}</p>
                <div className="flex gap-1.5 mt-2">
                  {product.colors.map((c, i) => (
                    <div key={i} className={`size-3 rounded-full ${c} border border-border-dark`}></div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 flex justify-center gap-2">
          <button className="size-10 flex items-center justify-center border border-primary bg-primary text-slate-100 font-bold">1</button>
          <button className="size-10 flex items-center justify-center border border-border-dark text-slate-400 font-bold hover:border-primary hover:text-primary transition-colors">2</button>
          <button className="size-10 flex items-center justify-center border border-border-dark text-slate-400 font-bold hover:border-primary hover:text-primary transition-colors">3</button>
          <button className="size-10 flex items-center justify-center border border-border-dark text-slate-400 font-bold hover:border-primary hover:text-primary transition-colors">
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>
      </div>
    </main>
  );
}
