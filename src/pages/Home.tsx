import { ArrowRight, ArrowUpRight, Star, CheckCircle2 } from "lucide-react";
import { categories, products, testimonials } from "../data";
import { ProductCard } from "../components/ProductCard";

export const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-brand-green pt-36 pb-20 px-6 relative overflow-hidden rounded-b-[40px] lg:rounded-b-[60px]">
        {/* Background text watermark */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none pointer-events-none select-none flex justify-center opacity-10">
          <h1 className="text-[12vw] font-black text-white whitespace-nowrap tracking-tighter m-0 -mb-4">
            PHARMACY
          </h1>
        </div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="text-white">
            <h1 className="text-5xl lg:text-6xl font-bold leading-[1.1] mb-6">
              Your Trusted<br />Online Pharmacy<br />for Every Need
            </h1>
            <p className="text-emerald-100 text-lg mb-10 max-w-md leading-relaxed">
              Order medicines, consult doctors online, and get doorstep delivery within 24 hours.
            </p>
            <div className="flex flex-wrap gap-4 mb-12">
              <button className="bg-brand-yellow text-gray-900 px-8 py-3.5 rounded-full font-bold hover:bg-[#cbe022] hover:scale-[1.02] active:scale-[0.98] transition-all shadow-sm">
                Shop Now
              </button>
              <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-3.5 rounded-full font-semibold hover:bg-white/20 transition-all">
                Explore More
              </button>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3].map((i) => (
                  <img
                    key={i}
                    src={`https://images.unsplash.com/photo-${1500000000000 + i}?auto=format&fit=crop&w=100&h=100&q=80`}
                    alt="User"
                    className="w-10 h-10 rounded-full border-2 border-brand-green object-cover bg-emerald-200"
                    onError={(e) => {
                      e.currentTarget.src = `https://ui-avatars.com/api/?name=User+${i}&background=random`;
                    }}
                  />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 font-bold text-brand-yellow mb-0.5">
                  <Star size={16} fill="currentColor" /> 4.9/5
                </div>
                <p className="text-sm text-emerald-100">Rated by 2,400+ families</p>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block h-[500px]">
            <img
              src="https://images.unsplash.com/photo-1594824432258-f94740f90e54?q=80&w=800&auto=format&fit=crop"
              alt="Doctor"
              className="absolute bottom-0 right-0 h-[110%] object-cover object-top z-10 mix-blend-luminosity opacity-90"
              style={{ maskImage: "linear-gradient(to top, black 80%, transparent 100%)", WebkitMaskImage: "linear-gradient(to top, black 80%, transparent 100%)" }}
            />
            {/* Floating Card */}
            <div className="absolute right-0 bottom-12 bg-white rounded-2xl p-4 flex gap-4 items-center shadow-2xl z-20 w-64 border border-gray-100/50 backdrop-blur-sm">
              <div className="bg-brand-gray p-2 rounded-xl">
                <img
                  src={products[2].image}
                  alt="Product"
                  className="w-16 h-16 object-contain"
                />
              </div>
              <div className="flex-1">
                <div className="w-2 h-2 rounded-full bg-brand-green mb-2"></div>
                <p className="text-xs font-semibold text-gray-900 leading-tight">
                  Quamtrax nutrition acid
                </p>
              </div>
              <div className="absolute -top-3 -right-3 bg-brand-yellow text-brand-green p-2 rounded-full shadow-lg">
                <ArrowUpRight size={16} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-6 py-16 space-y-24">
        {/* Categories */}
        <section>
          <div className="flex justify-between items-end mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Shop by Category</h2>
            <button className="flex items-center gap-2 text-gray-500 font-medium hover:text-brand-green transition-colors">
              View Category <ArrowRight size={18} />
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat) => (
              <div key={cat.id} className="group cursor-pointer">
                <div className="bg-brand-gray rounded-2xl aspect-square mb-4 p-6 flex items-center justify-center group-hover:shadow-md transition-all">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-center font-medium text-gray-900">{cat.name}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* Today's Deals */}
        <section>
          <div className="flex justify-between items-end mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Todays best deals</h2>
            <button className="flex items-center gap-2 text-gray-500 font-medium hover:text-brand-green transition-colors">
              View all <ArrowRight size={18} />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Promo Banners */}
        <section className="grid md:grid-cols-2 gap-6">
          <div className="bg-[#e8f3d6] rounded-[32px] p-10 flex flex-col justify-center relative overflow-hidden min-h-[300px]">
            <div className="relative z-10 w-1/2">
              <h3 className="text-3xl font-bold text-gray-900 mb-6 leading-tight">
                Maternal wellness<br />& care
              </h3>
              <button className="bg-brand-green text-white px-6 py-2.5 rounded-full font-medium text-sm inline-flex items-center gap-2 hover:bg-[#084d38] transition-colors mb-12">
                Shop Now <ArrowRight size={16} />
              </button>
              <div>
                <p className="text-4xl font-bold text-gray-900">15%</p>
                <p className="text-gray-600 font-medium text-sm">Cashback</p>
              </div>
            </div>
            <img 
              src="https://images.unsplash.com/photo-1521742409744-8395563a628c?q=80&w=600&auto=format&fit=crop" 
              alt="Maternal care" 
              className="absolute right-0 bottom-0 h-[120%] object-cover object-left opacity-90 mix-blend-multiply"
            />
          </div>

          <div className="bg-[#dcf0f2] rounded-[32px] p-10 flex flex-col justify-center relative overflow-hidden min-h-[300px]">
            <div className="relative z-10 w-1/2">
              <h3 className="text-3xl font-bold text-gray-900 mb-6 leading-tight">
                Migraine & head<br />pain relief
              </h3>
              <button className="bg-brand-green text-white px-6 py-2.5 rounded-full font-medium text-sm inline-flex items-center gap-2 hover:bg-[#084d38] transition-colors mb-12">
                Shop Now <ArrowRight size={16} />
              </button>
              <div>
                <p className="text-4xl font-bold text-gray-900">20%</p>
                <p className="text-gray-600 font-medium text-sm">Cashback</p>
              </div>
            </div>
            <img 
              src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=600&auto=format&fit=crop" 
              alt="Migraine relief" 
              className="absolute right-0 bottom-0 h-[120%] object-cover object-left opacity-90 mix-blend-multiply"
            />
          </div>
        </section>

        {/* Recent Products */}
        <section>
          <div className="flex justify-between items-end mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Recent products</h2>
            <button className="flex items-center gap-2 text-gray-500 font-medium hover:text-brand-green transition-colors">
              View all products <ArrowRight size={18} />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 gap-y-8">
            {products.slice(4, 12).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </main>

      {/* Testimonials */}
      <section className="bg-brand-green py-20 px-6 mt-12 rounded-t-[40px] lg:rounded-t-[60px]">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-white">What our Customers say</h2>
            <button className="flex items-center gap-2 text-brand-yellow font-semibold hover:text-white transition-colors">
              Next <ArrowRight size={18} />
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((test) => (
              <div key={test.id} className="bg-white rounded-3xl p-8 lg:p-10 flex flex-col md:flex-row gap-8 relative overflow-hidden shadow-xl">
                <div className="flex-1 relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex text-brand-green">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={18} fill="currentColor" />
                      ))}
                    </div>
                    <span className="font-bold text-gray-900">{test.rating}</span>
                    <span className="text-gray-500 text-sm">({test.reviews})</span>
                    <span className="text-sm font-bold flex items-center gap-1 text-gray-900 ml-2">
                      <Star size={14} fill="currentColor" className="text-green-500" /> Trustpilot
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{test.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-8 text-lg">
                    {test.content}
                  </p>
                  
                  <div className="flex items-center gap-4 mt-auto">
                    <img 
                      src={test.image} 
                      alt={test.author} 
                      className="w-12 h-12 rounded-full object-cover border-2 border-gray-100"
                    />
                    <div>
                      <p className="font-bold text-gray-900">{test.author}</p>
                      <p className="text-xs text-brand-green font-semibold flex items-center gap-1">
                        <CheckCircle2 size={12} /> {test.status}
                      </p>
                    </div>
                  </div>
                </div>
                
                {test.id === 1 && (
                  <div className="hidden md:block w-1/3">
                    <img 
                      src="https://images.unsplash.com/photo-1550572017-edb799988a80?q=80&w=300&auto=format&fit=crop" 
                      alt="Product review" 
                      className="w-full h-full object-contain absolute -right-10 top-1/2 -translate-y-1/2 opacity-90 scale-125"
                    />
                  </div>
                )}
                {test.id === 2 && (
                  <div className="hidden md:block w-5/12 h-full absolute right-0 top-0">
                    <img 
                      src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=400&auto=format&fit=crop" 
                      alt="Customer experience" 
                      className="w-full h-full object-cover rounded-l-3xl"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
