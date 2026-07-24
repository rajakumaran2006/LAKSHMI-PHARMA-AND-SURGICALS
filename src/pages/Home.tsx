import { ArrowRight, ArrowUpRight, Star, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { categories, products, testimonials } from "../data";
import { ProductCard } from "../components/ProductCard";

export const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-brand-green pt-28 pb-16 px-6 relative overflow-hidden rounded-b-[40px] lg:rounded-b-[60px]">
        {/* Background text watermark */}
        <div className="absolute bottom-[-3vw] -left-50 w-full overflow-hidden leading-none pointer-events-none select-none flex justify-center opacity-7">
          <h1 className="text-[12vw] font-black text-white whitespace-nowrap tracking-tighter m-0">
            PHARMACY
          </h1>
        </div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="text-white">
            <h1 className="text-5xl lg:text-6xl font-bold leading-[1.1] mb-6">
              Your Trusted<br />Online Store for<br />Medical Equipment
            </h1>
            <p className="text-emerald-100 text-lg mb-10 max-w-md leading-relaxed">
              Order medical equipment, clinic supplies, consult clinicians online, and get doorstep delivery.
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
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
                    src={`/images/user_avatar_${i}.png`}
                    alt={`User ${i}`}
                    className="w-10 h-10  rounded-full border-2 border-brand-green object-cover bg-emerald-200"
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

          <div className="relative hidden  lg:block h-[500px]">
            <img
              src="/images/hero_doctor.png"
              alt="Doctor"
              className="absolute -bottom-50 -right-20  h-[145%] object-cover object-top z-10 rounded-3xl shadow-2xl"
              style={{ maskImage: "linear-gradient(to top, black 85%, transparent 100%)", WebkitMaskImage: "linear-gradient(to top, black 85%, transparent 100%)" }}
            />
            {/* Floating Card */}
            <div className="absolute right-0 bottom-12 bg-white rounded-2xl p-4 flex gap-4 items-center shadow-2xl z-20 w-64 border border-gray-100/50 backdrop-blur-sm">
              <div className="bg-brand-gray p-2 rounded-xl">
                <img
                  src={products[1].image}
                  alt="Product"
                  className="w-16 h-16 object-contain"
                />
              </div>
              <div className="flex-1">
                <p className="text-xs uppercase font-semibold text-gray-900 leading-tight">
                  Blood Pressure Monitor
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
            <Link to="/products" className="flex items-center gap-2 text-gray-500 font-medium hover:text-brand-green transition-colors">
              View Category <ArrowRight size={18} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat) => (
              <Link to={`/products?category=${encodeURIComponent(cat.name)}`} key={cat.id} className="group cursor-pointer">
                <div className="bg-brand-gray rounded-2xl aspect-square mb-4 p-6 flex items-center justify-center group-hover:shadow-md transition-all">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-center font-medium text-gray-900">{cat.name}</h3>
              </Link>
            ))}
          </div>
        </section>

        {/* Today's Deals */}
        <section>
          <div className="flex justify-between items-end mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Todays best deals</h2>
            <Link to="/products" className="flex items-center gap-2 text-gray-500 font-medium hover:text-brand-green transition-colors">
              View all <ArrowRight size={18} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Promo Banners */}
        <section className="grid md:grid-cols-2 gap-6">
          <div className="bg-[#e8f3d6] rounded-[32px] p-10 flex flex-col justify-center relative overflow-hidden min-h-[300px] group">
            {/* Gradient mask to blend image and keep text readable */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#e8f3d6] via-[#e8f3d6]/95 to-transparent z-10 pointer-events-none" />
            
            <div className="relative z-20 w-1/2">
              <h3 className="text-3xl font-bold text-gray-900 mb-6 leading-tight">
                Mobility & Support<br />Equipments
              </h3>
              <Link to="/products?category=Mobility%20Equipment" className="bg-brand-green text-white px-6 py-2.5 rounded-full font-medium text-sm inline-flex items-center gap-2 hover:bg-[#084d38] transition-colors mb-12">
                Shop Now <ArrowRight size={16} />
              </Link>
              <div>
                <p className="text-4xl font-bold text-gray-900">15%</p>
                <p className="text-gray-600 font-medium text-sm">Cashback</p>
              </div>
            </div>
            <img 
              src="/images/promo_mobility.png" 
              alt="Mobility Equipment" 
              className="absolute right-0 bottom-0 h-full w-[55%] object-cover object-center opacity-95 rounded-r-[32px] z-0 group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          <div className="bg-[#dcf0f2] rounded-[32px] p-10 flex flex-col justify-center relative overflow-hidden min-h-[300px] group">
            {/* Gradient mask to blend image and keep text readable */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#dcf0f2] via-[#dcf0f2]/95 to-transparent z-10 pointer-events-none" />
            
            <div className="relative z-20 w-1/2">
              <h3 className="text-3xl font-bold text-gray-900 mb-6 leading-tight">
                Health & Vital<br />Monitoring
              </h3>
              <Link to="/products?category=Health%20Monitoring" className="bg-brand-green text-white px-6 py-2.5 rounded-full font-medium text-sm inline-flex items-center gap-2 hover:bg-[#084d38] transition-colors mb-12">
                Shop Now <ArrowRight size={16} />
              </Link>
              <div>
                <p className="text-4xl font-bold text-gray-900">20%</p>
                <p className="text-gray-600 font-medium text-sm">Cashback</p>
              </div>
            </div>
            <img 
              src="/images/promo_health.png" 
              alt="Health Monitoring Devices" 
              className="absolute right-0 bottom-0 h-full w-[55%] object-cover object-center opacity-95 rounded-r-[32px] z-0 group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </section>

        {/* Recent Products */}
        <section>
          <div className="flex justify-between items-end mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Recent products</h2>
            <Link to="/products" className="flex items-center gap-2 text-gray-500 font-medium hover:text-brand-green transition-colors">
              View all products <ArrowRight size={18} />
            </Link>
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
              <div key={test.id} className="bg-white rounded-3xl flex flex-col md:flex-row relative overflow-hidden shadow-xl">
                <div className="flex-1 p-8 lg:p-10 flex flex-col relative z-10">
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
                
                <div className="hidden md:block w-5/12 relative">
                  <img 
                    src={test.id === 1 
                      ? "/images/testimonial_1.png" 
                      : "/images/testimonial_2.png"
                    } 
                    alt={test.id === 1 ? "Product review" : "Customer experience"} 
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
