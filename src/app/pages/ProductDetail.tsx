import { Link } from "react-router";

export function ProductDetail() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12 flex-1">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Image Gallery Section */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative group aspect-[4/5] bg-surface-dark rounded-xl overflow-hidden cursor-zoom-in">
            <img 
              alt="Main Hoodie Image" 
              className="w-full h-full object-cover object-center transition duration-700 group-hover:scale-110" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAiRsZvhMFRPQUKAj5Ow8AftAwyyKSIhTFZVcEw-q9irhAPwq65I9464zxLrRhlRw7_SlUHnOzxDehABr4QB1txDNeMtonX4ieKjJ-cv0wAmvRC_cEYKmiXJcr0lTQh55zazvCeV2nIXu-eUZqRkihTcHOVYTAeqG_w6wp1llnXGlcCSvUMVuFZi_c2Ttvt_yB75f-KzCPzZhvE7rcegb1-x-vV85trZiX9Q4oXmvYqSzuD_MF58y8MBPeywwqpaX97QJdKWqmyF1U"
            />
            <div className="absolute top-4 right-4 flex flex-col gap-2">
              <button className="p-2 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-primary transition-colors flex items-center justify-center">
                <span className="material-symbols-outlined">favorite</span>
              </button>
              <button className="p-2 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-primary transition-colors flex items-center justify-center">
                <span className="material-symbols-outlined">share</span>
              </button>
            </div>
          </div>
          
          {/* Thumbnails */}
          <div className="grid grid-cols-4 gap-4">
            <div className="aspect-square bg-surface-dark rounded-lg border-2 border-primary overflow-hidden cursor-pointer">
              <img alt="Thumb 1" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZTRBggcMHPXTjZhUzvjDqr9zemtUVvR0OjqqZIHuYQQ2U1l8WYyPRYr9H7qfStyam7178WzbSaEbknIGov93Ky9ieDni37jTVU1fGWu1ZThe8HVnu_E9DK001JHP4LTiaNo2hGF5lGeVP4WvSC3GdJeZ31a7DX0ZMZZv9aL4UPBulmst9nCiSl-VnS0C2XFQEj3OjqPUTWU6A4sax1jt24gOsNIA6-pE4EL9235VUUg7h9XB-gDCwEXQkDa_nVCimQXZk6zoGngs"/>
            </div>
            <div className="aspect-square bg-surface-dark rounded-lg border-2 border-transparent hover:border-white/20 overflow-hidden cursor-pointer">
              <img alt="Thumb 2" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2rBRl8ajub0KPVkRf69SiaC8BLi-K_DQsa_jm7HcT3G2nVDqB_dK0fGTIUglVA2rMt0EMs8WltmTlBKtYKPaL8B8L2eUQJUQAiQp3OKboLUK5Nue6ChJXs-VjEAQWeJi3vlsVrzqmuKzIhjlcWRaknMWTDvHUnLOBcVRo8A9PKUQnsEKWQqqgUhfZ8wsnCClSpsmwmV_WTwtJfoOOxUXmsjgfmEocHMP7KlxZ1EhnAA-5eUWc79JX1LPx7wJ7QatnD_KNqLSyOA8"/>
            </div>
            <div className="aspect-square bg-surface-dark rounded-lg border-2 border-transparent hover:border-white/20 overflow-hidden cursor-pointer">
              <img alt="Thumb 3" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuATCTmJfVRTVBB5JpfDIzLBTVp6nou0fqCT58kspitO7fddeeas9iHnzK2FYZNiOH50AAJ0xLDOztxbIcYyYNDG-PUY25TppLjNEftccG7Qj4h53gSMoHMLmeqQzgbZELpU4h5sPaU9pu-C_VKz-cxK3uv4BP46PFsxc-q-1hZ9zLQEuRoPeWmXWD18GbdOmO7DjsRPMhxPkiYXN5ag2CNMi2GJNM04LXS-i94a3oLl1YMu6d42Cs9qbVIxhVydvVSZPFxUoVBBaKE"/>
            </div>
            <div className="aspect-square bg-surface-dark rounded-lg border-2 border-transparent hover:border-white/20 overflow-hidden cursor-pointer">
              <img alt="Thumb 4" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1GQzBt9qG-PoFND2bmX44iFgw0khBfE9pC6a7QLcg7uXMKT5atI27WXE295v5GMxa72avF74CKF7i8PiYZLzbC4WfeKmupuAkSPEY2JyYZiemCeeO8REx1NVb0eUXqhP4490Huc0lVfmmUFTqxp1zSpevdusVLGE_TCRyVCqZNsYlZ9J8j8Jx143jFjq55QNnx6Xb0gZ1wbXjsX_IO-i6dAi6b5Dk6FUeXscBXSvLXkLqw7ZUezwKx32-uizwOrHHjem7d6B0i88"/>
            </div>
          </div>
        </div>

        {/* Product Details Section */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <nav className="flex text-xs uppercase tracking-widest text-slate-500 mb-4 gap-2">
              <Link to="/" className="hover:text-primary">Home</Link>
              <span>/</span>
              <Link to="/collections/hoodies" className="hover:text-primary">Hoodies</Link>
              <span>/</span>
              <span className="text-slate-100">Signature</span>
            </nav>
            <h1 className="text-4xl font-black tracking-tight leading-none mb-2">SIGNATURE OVERSIZED HOODIE</h1>
            <div className="flex items-center gap-4 mt-4">
              <p className="text-2xl font-bold text-primary">$189.00</p>
              <span className="px-2 py-0.5 bg-primary/10 text-primary text-[10px] font-bold tracking-widest uppercase rounded">Limited Drop</span>
            </div>
          </div>

          {/* Color Selection */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <h3 className="text-sm font-bold uppercase tracking-widest">Color: <span className="text-slate-500">Midnight Jet</span></h3>
            </div>
            <div className="flex gap-4">
              <label className="size-10 rounded-full border-2 border-primary ring-2 ring-primary/20 cursor-pointer p-0.5">
                <div className="w-full h-full rounded-full bg-slate-950"></div>
                <input defaultChecked className="hidden" name="color" type="radio" />
              </label>
              <label className="size-10 rounded-full border-2 border-transparent hover:border-white/20 cursor-pointer p-0.5">
                <div className="w-full h-full rounded-full bg-slate-800"></div>
                <input className="hidden" name="color" type="radio" />
              </label>
              <label className="size-10 rounded-full border-2 border-transparent hover:border-white/20 cursor-pointer p-0.5">
                <div className="w-full h-full rounded-full bg-slate-600"></div>
                <input className="hidden" name="color" type="radio" />
              </label>
            </div>
          </div>

          {/* Size Selection */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <h3 className="text-sm font-bold uppercase tracking-widest">Select Size</h3>
              <button className="text-xs font-bold text-slate-500 underline decoration-primary underline-offset-4 hover:text-primary">SIZE GUIDE</button>
            </div>
            <div className="grid grid-cols-5 gap-2">
              <label className="relative border-2 border-white/10 hover:border-primary/50 cursor-pointer text-center py-3 rounded-xl transition-all has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                <input className="hidden" name="size" type="radio" />
                <span className="text-sm font-bold">XS</span>
              </label>
              <label className="relative border-2 border-white/10 hover:border-primary/50 cursor-pointer text-center py-3 rounded-xl transition-all has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                <input className="hidden" name="size" type="radio" />
                <span className="text-sm font-bold">S</span>
              </label>
              <label className="relative border-2 border-white/10 hover:border-primary/50 cursor-pointer text-center py-3 rounded-xl transition-all has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                <input defaultChecked className="hidden" name="size" type="radio" />
                <span className="text-sm font-bold">M</span>
              </label>
              <label className="relative border-2 border-white/10 hover:border-primary/50 cursor-pointer text-center py-3 rounded-xl transition-all has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                <input className="hidden" name="size" type="radio" />
                <span className="text-sm font-bold">L</span>
              </label>
              <label className="relative border-2 border-white/10 hover:border-primary/50 cursor-pointer text-center py-3 rounded-xl transition-all has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                <input className="hidden" name="size" type="radio" />
                <span className="text-sm font-bold">XL</span>
              </label>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3">
            <Link to="/cart" className="w-full h-14 bg-primary text-white font-black text-lg uppercase tracking-widest rounded-xl hover:brightness-110 transition-all flex items-center justify-center gap-2">
              <span className="material-symbols-outlined">shopping_bag</span>
              Add to Cart
            </Link>
            <button className="w-full h-14 bg-white text-black font-black text-lg uppercase tracking-widest rounded-xl hover:bg-slate-100 transition-all">
              Buy it Now
            </button>
            <a className="w-full h-14 border-2 border-green-500/50 hover:bg-green-500/10 text-green-500 font-bold text-sm uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2" href="https://wa.me/">
              <svg className="size-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"></path></svg>
              Order via WhatsApp
            </a>
          </div>

          {/* Info Accordions */}
          <div className="border-t border-white/10 divide-y divide-white/10">
            <details className="group py-4" open>
              <summary className="list-none flex justify-between items-center cursor-pointer font-bold uppercase tracking-widest text-sm">
                Product Description
                <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
              </summary>
              <div className="mt-4 text-slate-400 leading-relaxed text-sm">
                Engineered for ultimate comfort and presence. The Signature Oversized Hoodie features a custom heavyweight French Terry knit, dropped shoulders, and a structured hood that maintains its shape. A minimal aesthetic for maximum impact.
              </div>
            </details>
            <details className="group py-4">
              <summary className="list-none flex justify-between items-center cursor-pointer font-bold uppercase tracking-widest text-sm">
                Fabric & Care
                <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
              </summary>
              <div className="mt-4 text-slate-400 text-sm space-y-2">
                <p>• 100% Organic Heavyweight Cotton (480 GSM)</p>
                <p>• Pre-shrunk for the perfect fit wash after wash</p>
                <p>• Machine wash cold, hang dry recommended</p>
              </div>
            </details>
            <details className="group py-4">
              <summary className="list-none flex justify-between items-center cursor-pointer font-bold uppercase tracking-widest text-sm">
                Shipping & Returns
                <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
              </summary>
              <div className="mt-4 text-slate-400 text-sm">
                Free worldwide shipping on orders over $250. 30-day hassle-free returns. Ships within 24-48 hours.
              </div>
            </details>
          </div>
        </div>
      </div>
    </main>
  );
}
