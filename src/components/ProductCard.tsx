import { Heart } from "lucide-react";
import { Link } from "react-router-dom";

export const ProductCard = ({ product }: { product: any; key?: any }) => (
  <Link to={`/product/${product.id}`} className="block border border-gray-100 rounded-3xl p-5 relative group hover:shadow-xl hover:border-gray-200 transition-all bg-white flex flex-col h-full">
    {product.save && (
      <div className="absolute top-5 left-5 bg-brand-yellow text-brand-green text-[10px] uppercase tracking-wider font-extrabold px-3 py-1 rounded-full z-10 shadow-sm">
        Save {product.save}
      </div>
    )}
    <button className="absolute top-5 right-5 p-2 bg-white/80 backdrop-blur-sm rounded-full text-gray-400 hover:text-brand-green hover:bg-white transition-colors z-10 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0" onClick={(e) => e.preventDefault()}>
      <Heart size={18} />
    </button>
    <div className="bg-brand-gray rounded-2xl mb-5 p-6 flex justify-center items-center h-48 relative overflow-hidden group-hover:bg-gray-100 transition-colors">
      <img
        src={product.image}
        alt={product.title}
        className="object-contain h-full mix-blend-multiply group-hover:scale-110 transition-transform duration-500"
      />
    </div>
    <div className="flex-1 flex flex-col">
      <h3 className="font-bold text-gray-900 leading-snug mb-2 line-clamp-2 text-[15px] group-hover:text-brand-green transition-colors">
        {product.title}
      </h3>
      <div className="mt-auto pt-4">
        <div className="flex justify-between items-end mb-5">
          <div>
            {product.save && (
              <p className="text-xs text-gray-400 line-through mb-0.5">
                ₹ {(parseFloat(product.price.replace(/[^0-9.]/g, '')) + parseFloat(product.save.replace(/[^0-9.]/g, ''))).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            )}
            <p className="font-black text-gray-900 text-lg">{product.price}</p>
          </div>
          <p className="text-xs text-gray-500 font-medium bg-gray-50 px-2 py-1 rounded-md">{product.pieces}</p>
        </div>
        <button className="w-full bg-brand-green text-white rounded-xl py-3 font-bold text-sm hover:bg-[#084d38] active:scale-[0.98] transition-all" onClick={(e) => e.preventDefault()}>
          Add to Cart
        </button>
      </div>
    </div>
  </Link>
);
