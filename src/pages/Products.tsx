import { useState, useEffect, useMemo } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { ChevronRight, SlidersHorizontal, Search, ArrowUpDown, X, Check } from "lucide-react";
import { categories, products } from "../data";
import { ProductCard } from "../components/ProductCard";

export const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedSort, setSelectedSort] = useState<string>("default");
  const [showMobileFilters, setShowMobileFilters] = useState<boolean>(false);

  // Extract clean number from price string
  const getNumericPrice = (priceStr: string) => {
    return parseFloat(priceStr.replace(/[^0-9.]/g, "")) || 0;
  };

  // Find maximum price from products list dynamically
  const maxProductPrice = useMemo(() => {
    return Math.max(...products.map(p => getNumericPrice(p.price)), 1000);
  }, []);

  const [priceRange, setPriceRange] = useState<number>(maxProductPrice);

  // Sync state with URL params
  const searchQuery = searchParams.get("search") || "";
  const selectedCategory = searchParams.get("category") || "All";

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Filter products based on search, category, and price range
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
      const matchesPrice = getNumericPrice(product.price) <= priceRange;

      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [searchQuery, selectedCategory, priceRange]);

  // Sort products
  const sortedProducts = useMemo(() => {
    const items = [...filteredProducts];
    if (selectedSort === "price-low") {
      return items.sort((a, b) => getNumericPrice(a.price) - getNumericPrice(b.price));
    }
    if (selectedSort === "price-high") {
      return items.sort((a, b) => getNumericPrice(b.price) - getNumericPrice(a.price));
    }
    if (selectedSort === "name-asc") {
      return items.sort((a, b) => a.title.localeCompare(b.title));
    }
    if (selectedSort === "savings") {
      return items.sort((a, b) => {
        const saveA = a.save ? getNumericPrice(a.save) : 0;
        const saveB = b.save ? getNumericPrice(b.save) : 0;
        return saveB - saveA;
      });
    }
    return items; // default
  }, [filteredProducts, selectedSort]);

  const handleCategorySelect = (categoryName: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (categoryName === "All") {
      newParams.delete("category");
    } else {
      newParams.set("category", categoryName);
    }
    setSearchParams(newParams);
  };

  const handleSearchChange = (val: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (val) {
      newParams.set("search", val);
    } else {
      newParams.delete("search");
    }
    setSearchParams(newParams);
  };

  const clearAllFilters = () => {
    setSearchParams({});
    setPriceRange(maxProductPrice);
    setSelectedSort("default");
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link to="/" className="hover:text-brand-green transition-colors">Home</Link>
          <ChevronRight size={16} />
          <span className="text-gray-900 font-medium">Products</span>
        </nav>


        {/* Search & Mobile Filter Trigger */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-8 bg-white p-4 rounded-3xl border border-gray-100 shadow-sm">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full bg-gray-50 border border-gray-150 rounded-2xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-all"
            />
            {searchQuery && (
              <button 
                onClick={() => handleSearchChange("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
            <button 
              onClick={() => setShowMobileFilters(true)}
              className="lg:hidden flex items-center gap-2 border border-gray-200 px-5 py-3 rounded-2xl text-sm font-semibold hover:bg-gray-50 active:scale-[0.98] transition-all text-gray-700 w-full justify-center sm:w-auto"
            >
              <SlidersHorizontal size={18} />
              Filters
            </button>

            <div className="flex items-center gap-2 border border-gray-200 px-4 py-2.5 rounded-2xl text-sm font-semibold text-gray-700 bg-white">
              <ArrowUpDown size={16} className="text-gray-400" />
              <select 
                value={selectedSort} 
                onChange={(e) => setSelectedSort(e.target.value)}
                className="bg-transparent focus:outline-none pr-2 cursor-pointer font-medium"
              >
                <option value="default">Sort by: Relevance</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name-asc">Product Name: A-Z</option>
                <option value="savings">Biggest Savings</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8 items-start">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block bg-white border border-gray-100 rounded-3xl p-6 shadow-sm sticky top-32">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-100">
              <h3 className="font-bold text-gray-900 text-lg flex items-center gap-2">
                <SlidersHorizontal size={18} className="text-brand-green" /> Filters
              </h3>
              {(selectedCategory !== "All" || searchQuery || priceRange < maxProductPrice) && (
                <button 
                  onClick={clearAllFilters}
                  className="text-xs text-red-500 hover:text-red-700 font-semibold transition-colors"
                >
                  Clear All
                </button>
              )}
            </div>

            {/* Category Filter */}
            <div className="mb-8">
              <h4 className="font-bold text-gray-900 text-sm mb-4 uppercase tracking-wider">Categories</h4>
              <div className="space-y-2">
                <button
                  onClick={() => handleCategorySelect("All")}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                    selectedCategory === "All"
                      ? "bg-brand-green/5 text-brand-green font-semibold"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <span>All Categories</span>
                  <span className="text-xs bg-gray-100 text-gray-500 px-2.5 py-0.5 rounded-full font-bold">
                    {products.length}
                  </span>
                </button>
                {categories.map((cat) => {
                  const isSelected = selectedCategory === cat.name;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => handleCategorySelect(cat.name)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                        isSelected
                          ? "bg-brand-green/5 text-brand-green font-semibold"
                          : "text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      <span className="truncate">{cat.name}</span>
                      {isSelected && <Check size={16} className="text-brand-green shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price Filter */}
            <div>
              <h4 className="font-bold text-gray-900 text-sm mb-4 uppercase tracking-wider">Max Price</h4>
              <div className="space-y-4">
                <input
                  type="range"
                  min="50"
                  max={maxProductPrice}
                  step="100"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-brand-green"
                />
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-500 font-medium">₹ 50</span>
                  <span className="font-bold text-brand-green bg-brand-green/5 px-3 py-1 rounded-full">
                    ₹ {priceRange.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            </div>
          </aside>

          {/* Product Grid Area */}
          <main className="lg:col-span-3">
            {/* Active Filters Pills */}
            {(selectedCategory !== "All" || searchQuery || priceRange < 3000) && (
              <div className="flex flex-wrap gap-2 mb-6 items-center">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider mr-2">Active Filters:</span>
                {selectedCategory !== "All" && (
                  <span className="inline-flex items-center gap-1 bg-white border border-gray-150 px-3 py-1 rounded-full text-xs font-semibold text-gray-700 shadow-sm">
                    Category: {selectedCategory}
                    <button onClick={() => handleCategorySelect("All")} className="hover:text-red-500 transition-colors">
                      <X size={14} />
                    </button>
                  </span>
                )}
                {searchQuery && (
                  <span className="inline-flex items-center gap-1 bg-white border border-gray-150 px-3 py-1 rounded-full text-xs font-semibold text-gray-700 shadow-sm">
                    Search: "{searchQuery}"
                    <button onClick={() => handleSearchChange("")} className="hover:text-red-500 transition-colors">
                      <X size={14} />
                    </button>
                  </span>
                )}
                {priceRange < maxProductPrice && (
                  <span className="inline-flex items-center gap-1 bg-white border border-gray-150 px-3 py-1 rounded-full text-xs font-semibold text-gray-700 shadow-sm">
                    Max Price: ₹ {priceRange}
                    <button onClick={() => setPriceRange(maxProductPrice)} className="hover:text-red-500 transition-colors">
                      <X size={14} />
                    </button>
                  </span>
                )}
              </div>
            )}

            {/* Results count */}
            <div className="flex justify-between items-center mb-6">
              <p className="text-sm font-medium text-gray-500">
                Showing <span className="font-bold text-gray-900">{sortedProducts.length}</span> of{" "}
                <span className="font-bold text-gray-950">{products.length}</span> products
              </p>
            </div>

            {/* Product Grid */}
            {sortedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl border border-gray-100 p-12 text-center max-w-lg mx-auto shadow-sm my-8">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-400">
                  <Search size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">No Products Found</h3>
                <p className="text-gray-500 mb-8 leading-relaxed">
                  We couldn't find any products matching your current filters. Try adjusting your search query, price range, or categories.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="bg-brand-green text-white font-bold px-6 py-3 rounded-full hover:bg-[#084d38] active:scale-[0.98] transition-all text-sm"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div 
            onClick={() => setShowMobileFilters(false)}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
          />
          
          {/* Drawer content */}
          <div className="absolute right-0 top-0 bottom-0 w-full max-w-xs bg-white p-6 shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-300">
            <div className="flex justify-between items-center pb-4 border-b border-gray-100 mb-6">
              <h3 className="font-bold text-gray-900 text-lg">Filters</h3>
              <button 
                onClick={() => setShowMobileFilters(false)}
                className="p-1 hover:bg-gray-100 rounded-full transition-colors text-gray-500"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-8 pr-1">
              {/* Category Filter */}
              <div>
                <h4 className="font-bold text-gray-900 text-xs mb-4 uppercase tracking-wider">Categories</h4>
                <div className="space-y-2">
                  <button
                    onClick={() => {
                      handleCategorySelect("All");
                      setShowMobileFilters(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                      selectedCategory === "All"
                        ? "bg-brand-green/5 text-brand-green font-semibold"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    <span>All Categories</span>
                    <span className="text-xs bg-gray-100 text-gray-500 px-2.5 py-0.5 rounded-full font-bold">
                      {products.length}
                    </span>
                  </button>
                  {categories.map((cat) => {
                    const isSelected = selectedCategory === cat.name;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => {
                          handleCategorySelect(cat.name);
                          setShowMobileFilters(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                          isSelected
                            ? "bg-brand-green/5 text-brand-green font-semibold"
                            : "text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        <span className="truncate">{cat.name}</span>
                        {isSelected && <Check size={16} className="text-brand-green shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Price Filter */}
              <div>
                <h4 className="font-bold text-gray-900 text-xs mb-4 uppercase tracking-wider">Max Price</h4>
                <div className="space-y-4">
                  <input
                    type="range"
                    min="50"
                    max={maxProductPrice}
                    step="100"
                    value={priceRange}
                    onChange={(e) => setPriceRange(Number(e.target.value))}
                    className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-brand-green"
                  />
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-500 font-medium">₹ 50</span>
                    <span className="font-bold text-brand-green bg-brand-green/5 px-3 py-1 rounded-full">
                      ₹ {priceRange.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-gray-100 mt-auto space-y-3">
              {(selectedCategory !== "All" || searchQuery || priceRange < maxProductPrice) && (
                <button
                  onClick={() => {
                    clearAllFilters();
                    setShowMobileFilters(false);
                  }}
                  className="w-full border border-red-200 text-red-600 font-bold py-3 rounded-2xl text-sm hover:bg-red-50 active:scale-[0.98] transition-all"
                >
                  Clear All Filters
                </button>
              )}
              <button
                onClick={() => setShowMobileFilters(false)}
                className="w-full bg-brand-green text-white font-bold py-3 rounded-2xl text-sm hover:bg-[#084d38] active:scale-[0.98] transition-all"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
