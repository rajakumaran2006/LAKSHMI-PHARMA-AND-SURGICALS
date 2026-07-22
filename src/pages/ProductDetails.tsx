import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ChevronRight, Star, Heart, Minus, Plus, Upload, CheckCircle2, X } from "lucide-react";
import { products } from "../data";
import { ProductCard } from "../components/ProductCard";

export const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState<any>(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [activeImage, setActiveImage] = useState(0);
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    // Scroll to top on route change
    window.scrollTo(0, 0);
    const found = products.find((p) => p.id === Number(id)) || products[0];
    setProduct(found);
  }, [id]);

  if (!product) return null;

  const relatedProducts = products.filter(p => p.id !== product.id).slice(0, 4);

  const numericPrice = parseFloat(product.price.replace(/[^0-9.]/g, ''));
  const totalPrice = (numericPrice * quantity).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div className="pt-32 pb-16">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link to="/" className="hover:text-brand-green transition-colors">Home</Link>
          <ChevronRight size={16} />
          <Link to="/products" className="hover:text-brand-green transition-colors">Products</Link>
          <ChevronRight size={16} />
          <Link to={`/products?category=${encodeURIComponent(product.category)}`} className="hover:text-brand-green transition-colors">{product.category}</Link>
          <ChevronRight size={16} />
          <span className="text-gray-900 font-medium truncate max-w-[200px] sm:max-w-none">{product.title}</span>
        </nav>

        {/* Main Product Area */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          
          {/* Left: Product Visuals */}
          <div className="flex flex-col-reverse md:flex-row gap-4">
            {/* Thumbnails */}
            <div className="flex md:flex-col gap-4 md:w-24 overflow-x-auto md:overflow-visible pb-2 md:pb-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              {[0, 1, 2, 3].map((index) => (
                <div 
                  key={index} 
                  onClick={() => setActiveImage(index)}
                  className={`bg-brand-gray border-2 rounded-xl p-2 cursor-pointer aspect-square flex items-center justify-center shrink-0 w-20 md:w-full transition-colors ${activeImage === index ? 'border-brand-green' : 'border-transparent hover:border-gray-200'}`}
                >
                  <img src={product.image} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-contain mix-blend-multiply" />
                </div>
              ))}
            </div>
            
            {/* Main Image */}
            <div className="flex-1 bg-brand-gray rounded-3xl p-8 relative flex items-center justify-center min-h-[400px]">
              {product.save && (
                <div className="absolute top-6 right-6 bg-brand-yellow text-black text-sm font-bold px-3 py-1.5 rounded z-10">
                  {product.save}
                </div>
              )}
              <button className="absolute top-6 left-6 p-3 bg-white rounded-full text-gray-400 hover:text-brand-green shadow-sm transition-colors z-10">
                <Heart size={24} />
              </button>
              <img 
                key={activeImage}
                src={product.image} 
                alt={product.title} 
                className="w-full max-w-sm object-contain mix-blend-multiply transition-opacity duration-300" 
              />
            </div>
          </div>

          {/* Right: Product Details */}
          <div className="flex flex-col">
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">{product.title}</h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex text-brand-green">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} fill="currentColor" />
                ))}
              </div>
              <span className="text-gray-600 text-sm font-medium">4.8 (124 Reviews)</span>
              <span className="flex items-center gap-1 text-sm font-bold text-brand-green bg-green-50 px-2.5 py-1 rounded-full">
                <CheckCircle2 size={16} /> In Stock
              </span>
            </div>

            <div className="mb-8">
              <div className="flex items-end gap-3 mb-2">
                <span className="text-4xl font-bold text-gray-900">{product.price}</span>
                {product.save && (
                  <span className="text-xl text-gray-400 line-through mb-1">
                    ₹ {(parseFloat(product.price.replace(/[^0-9.]/g, '')) + parseFloat(product.save.replace(/[^0-9.]/g, ''))).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                )}
              </div>
              <p className="text-gray-500">Pack size: {product.pieces}</p>
            </div>

            <p className="text-gray-600 leading-relaxed mb-8">
              High-quality medical product ensuring the best results. Please read the label carefully before use and follow your doctor's instructions.
            </p>

            {/* Actions */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center bg-gray-50 border border-gray-200 rounded-full px-2 w-max mb-4">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 text-gray-500 hover:text-brand-green transition-colors">
                  <Minus size={20} />
                </button>
                <span className="w-12 text-center font-bold text-gray-900">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="p-3 text-gray-500 hover:text-brand-green transition-colors">
                  <Plus size={20} />
                </button>
              </div>
              
              <button 
                onClick={() => {
                  setToastMessage(`Added ${quantity} item(s) to cart`);
                  setTimeout(() => setToastMessage(""), 3000);
                }}
                className="w-full bg-brand-yellow text-gray-900 font-bold text-lg rounded-full py-4 hover:bg-[#cbe022] active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-sm"
              >
                Add to Cart <span className="font-normal text-sm opacity-80 border-l border-gray-900/20 pl-2 ml-2">₹{totalPrice}</span>
              </button>
              <button 
                onClick={() => {
                  setToastMessage("Prescription upload initiated");
                  setTimeout(() => setToastMessage(""), 3000);
                }}
                className="w-full flex items-center justify-center gap-2 bg-brand-green text-white py-4 rounded-full font-bold text-lg hover:bg-[#084d38] active:scale-[0.98] transition-all shadow-sm"
              >
                <Upload size={20} />
                Upload Prescription to Buy
              </button>
            </div>

            {/* Meta */}
            <div className="border-t border-gray-100 pt-6 space-y-3 text-sm">
              <div className="flex text-gray-600">
                <span className="w-32 font-medium text-gray-900">SKU:</span>
                <span>MED-{product.id}9824</span>
              </div>
              <div className="flex text-gray-600">
                <span className="w-32 font-medium text-gray-900">Category:</span>
                <Link to={`/products?category=${encodeURIComponent(product.category)}`} className="text-brand-green cursor-pointer hover:underline">{product.category}</Link>
              </div>
            </div>
          </div>
        </div>

        {/* Information Tabs */}
        <div className="mb-20">
          <div className="flex border-b border-gray-200 gap-8 mb-8">
            {['description', 'specifications', 'reviews'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-lg font-bold capitalize transition-colors relative ${
                  activeTab === tab ? 'text-brand-green' : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                {tab === 'reviews' ? 'Customer Reviews' : tab}
                {activeTab === tab && (
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-brand-green rounded-t-full" />
                )}
              </button>
            ))}
          </div>

          <div className="prose prose-lg max-w-none text-gray-600">
            {activeTab === 'description' && (
              <div className="space-y-4">
                <p>
                  This medication is used to treat a variety of conditions. It works by restoring the balance of certain natural substances in the body. Detailed usage instructions are provided on the packaging.
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Fast-acting formula for quick relief</li>
                  <li>Clinically tested and proven safe</li>
                  <li>Manufactured in GMP certified facilities</li>
                  <li>Available in convenient packaging</li>
                </ul>
              </div>
            )}
            {activeTab === 'specifications' && (
              <div className="bg-gray-50 rounded-2xl p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex border-b border-gray-200 pb-4">
                    <span className="w-1/3 font-medium text-gray-900">Brand</span>
                    <span>Lakshmi Pharma</span>
                  </div>
                  <div className="flex border-b border-gray-200 pb-4">
                    <span className="w-1/3 font-medium text-gray-900">Form</span>
                    <span>Tablets / Liquid</span>
                  </div>
                  <div className="flex border-b border-gray-200 pb-4">
                    <span className="w-1/3 font-medium text-gray-900">Packaging</span>
                    <span>Bottle / Blister</span>
                  </div>
                  <div className="flex border-b border-gray-200 pb-4">
                    <span className="w-1/3 font-medium text-gray-900">Storage</span>
                    <span>Store below 25°C</span>
                  </div>
                </div>
              </div>
            )}
            {activeTab === 'reviews' && (
              <div className="space-y-8">
                <div className="flex flex-col md:flex-row gap-8 items-start md:items-center p-8 bg-brand-green/5 rounded-3xl">
                  <div className="text-center md:text-left min-w-[150px]">
                    <p className="text-6xl font-bold text-brand-green mb-2">4.8</p>
                    <div className="flex text-brand-green justify-center md:justify-start mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={18} fill="currentColor" />
                      ))}
                    </div>
                    <p className="text-sm text-gray-600 font-medium">Based on 124 Reviews</p>
                  </div>
                  <div className="flex-1 w-full space-y-3">
                    {[5, 4, 3, 2, 1].map((rating) => (
                      <div key={rating} className="flex items-center gap-4">
                        <div className="flex items-center gap-1 w-16 text-sm font-medium text-gray-600">
                          {rating} <Star size={14} className="text-gray-400" fill="currentColor"/>
                        </div>
                        <div className="flex-1 h-2.5 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-brand-yellow rounded-full" 
                            style={{ width: `${rating === 5 ? 85 : rating === 4 ? 10 : 2}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="w-full md:w-auto flex justify-center mt-4 md:mt-0">
                    <button className="bg-white border-2 border-brand-green text-brand-green px-6 py-3 rounded-full font-bold hover:bg-brand-green hover:text-white transition-colors whitespace-nowrap">
                      Write a Review
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <section>
          <div className="flex justify-between items-end mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Related Products</h2>
            <button className="flex items-center gap-2 text-gray-500 font-medium hover:text-brand-green transition-colors">
              View all <ChevronRight size={18} />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Toast Notification */}
        {toastMessage && (
          <div className="fixed bottom-6 right-6 bg-gray-900 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 z-50 transition-all">
            <CheckCircle2 size={20} className="text-brand-yellow" />
            <span className="font-medium">{toastMessage}</span>
            <button onClick={() => setToastMessage("")} className="ml-4 text-gray-400 hover:text-white transition-colors">
              <X size={16} />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
