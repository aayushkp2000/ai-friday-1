import { useEffect, useState, useCallback } from "react";
import { Search, X, Tag, Package, ChevronLeft, ChevronRight, ShoppingBag, RefreshCw, Info } from "lucide-react";
import { fetchCatalog, fetchCategories } from "../api";
import { Product } from "../mockData";

const CATEGORY_ICONS: Record<string, string> = {
  "Electronics":            "💻",
  "Clothing":               "👗",
  "Home & Kitchen":         "🏠",
  "Sports & Fitness":       "🏋️",
  "Beauty & Personal Care": "💄",
  "Books & Stationery":     "📚",
  "Toys & Games":           "🎮",
  "Grocery & Gourmet":      "🛒",
};

function StarsRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1,2,3,4,5].map(s => (
        <span key={s} className={`text-sm ${s <= Math.round(rating) ? "text-yellow-400" : "text-gray-200"}`}>★</span>
      ))}
    </div>
  );
}

function AvailabilityBadge({ status }: { status: string }) {
  const cls =
    status === "In Stock"    ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
    status === "Low Stock"   ? "bg-amber-50 text-amber-700 border-amber-200"       :
    "bg-red-50 text-red-600 border-red-200";
  return <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${cls}`}>{status}</span>;
}

function ProductModal({ product, onClose }: { product: Product; onClose: () => void }) {
  const disc = Math.round(((product.price - product.discounted_price) / product.price) * 100);
  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
        <div className="bg-gradient-to-r from-indigo-500 to-violet-600 p-5 text-white">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-indigo-200 text-xs font-medium">{product.brand} · {product.sku}</p>
              <h3 className="text-lg font-bold mt-1">{product.name}</h3>
              <p className="text-indigo-200 text-sm mt-1">{product.category}</p>
            </div>
            <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-lg transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="p-5 space-y-4">
          {/* Price */}
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold text-indigo-700">₹{product.discounted_price.toLocaleString('en-IN')}</span>
            {disc > 0 && (
              <>
                <span className="text-gray-400 line-through text-sm">₹{product.price.toLocaleString('en-IN')}</span>
                <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full font-semibold">{disc}% off</span>
              </>
            )}
            <div className="ml-auto"><AvailabilityBadge status={product.availability} /></div>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <StarsRating rating={product.rating} />
            <span className="text-sm text-gray-600">{product.rating}/5 ({product.review_count.toLocaleString()} reviews)</span>
          </div>

          {/* Stock */}
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <Package className="w-4 h-4 text-gray-400" />
            <span>{product.stock} units available</span>
          </div>

          {/* Promo */}
          {product.promotion && (
            <div className="bg-violet-50 border border-violet-200 rounded-xl p-3 flex items-center gap-2">
              <Tag className="w-4 h-4 text-violet-600" />
              <span className="text-sm text-violet-700 font-medium">{product.promotion}</span>
            </div>
          )}

          {/* Description */}
          <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>

          {/* Return policy */}
          <div className="bg-gray-50 rounded-xl p-3">
            <p className="text-xs font-semibold text-gray-700 mb-1 flex items-center gap-1"><RefreshCw className="w-3 h-3" />Return Policy</p>
            <p className="text-xs text-gray-600">{product.return_policy}</p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1">
            {product.tags.map(t => (
              <span key={t} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">#{t}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProductCard({ product, onClick }: { product: Product; onClick: () => void }) {
  const disc = Math.round(((product.price - product.discounted_price) / product.price) * 100);
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 overflow-hidden flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-br from-gray-50 to-indigo-50 p-4 flex items-center justify-center h-28 relative">
        <span className="text-4xl">{CATEGORY_ICONS[product.category] || "📦"}</span>
        {product.promotion && (
          <span className="absolute top-2 right-2 bg-violet-600 text-white text-xs px-2 py-0.5 rounded-full">Sale</span>
        )}
        {product.availability === "Low Stock" && (
          <span className="absolute top-2 left-2 bg-amber-500 text-white text-xs px-2 py-0.5 rounded-full">Low Stock</span>
        )}
      </div>

      {/* Body */}
      <div className="p-4 flex flex-col flex-1 gap-2">
        <div>
          <p className="text-xs text-indigo-600 font-medium">{product.brand}</p>
          <h4 className="text-sm font-semibold text-gray-900 leading-tight mt-0.5 line-clamp-2">{product.name}</h4>
        </div>

        <StarsRating rating={product.rating} />

        <div className="flex items-center gap-2">
          <span className="font-bold text-indigo-700">₹{product.discounted_price.toLocaleString('en-IN')}</span>
          {disc > 0 && (
            <>
              <span className="text-xs text-gray-400 line-through">₹{product.price.toLocaleString('en-IN')}</span>
              <span className="text-xs bg-green-100 text-green-700 rounded-full px-1.5 font-medium">{disc}%</span>
            </>
          )}
        </div>

        <div className="mt-auto flex items-center justify-between">
          <AvailabilityBadge status={product.availability} />
          <button onClick={onClick} className="flex items-center gap-1 text-xs text-indigo-600 hover:text-indigo-800 font-medium">
            <Info className="w-3.5 h-3.5" />Details
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ProductCatalog({ onAskAbout: _onAskAbout }: { onAskAbout?: (q: string) => void }) {
  const [items, setItems]       = useState<Product[]>([]);
  const [total, setTotal]       = useState(0);
  const [page, setPage]         = useState(1);
  const [loading, setLoading]   = useState(true);
  const [search, setSearch]     = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [category, setCategory] = useState("");
  const [inStock, setInStock]   = useState(false);
  const [maxPrice, setMaxPrice] = useState<number | undefined>();
  const [categories, setCategories] = useState<{ name: string; count: number }[]>([]);
  const [selected, setSelected] = useState<Product | null>(null);
  const LIMIT = 12;

  useEffect(() => { fetchCategories().then(setCategories); }, []);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(t);
  }, [search]);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetchCatalog({
      category:  category || undefined,
      search:    debouncedSearch || undefined,
      in_stock:  inStock || undefined,
      max_price: maxPrice,
      page, limit: LIMIT,
    });
    setItems(res.items);
    setTotal(res.total);
    setLoading(false);
  }, [category, debouncedSearch, inStock, maxPrice, page]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => { setPage(1); }, [category, debouncedSearch, inStock, maxPrice]);

  const totalPages = Math.ceil(total / LIMIT);

  return (
    <div className="flex flex-col h-full">
      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-4 space-y-3">
        <div className="flex flex-wrap gap-3">
          {/* Search */}
          <div className="flex-1 min-w-48 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products, brands…"
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-gray-50" />
            {search && <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2"><X className="w-3.5 h-3.5 text-gray-400" /></button>}
          </div>

          {/* Category */}
          <select value={category} onChange={e => setCategory(e.target.value)}
            className="border border-gray-200 rounded-xl text-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-gray-50 text-gray-700 min-w-40">
            <option value="">All Categories</option>
            {categories.map(c => <option key={c.name} value={c.name}>{CATEGORY_ICONS[c.name]} {c.name} ({c.count})</option>)}
          </select>

          {/* Max price */}
          <select value={maxPrice ?? ""} onChange={e => setMaxPrice(e.target.value ? Number(e.target.value) : undefined)}
            className="border border-gray-200 rounded-xl text-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-gray-50 text-gray-700">
            <option value="">Any Price</option>
            <option value="500">Under ₹500</option>
            <option value="1000">Under ₹1,000</option>
            <option value="5000">Under ₹5,000</option>
            <option value="20000">Under ₹20,000</option>
          </select>

          {/* In stock toggle */}
          <label className="flex items-center gap-2 cursor-pointer bg-gray-50 border border-gray-200 rounded-xl px-3 py-2">
            <div className={`w-8 h-4 rounded-full transition-colors ${inStock ? "bg-indigo-500" : "bg-gray-200"}`}
              onClick={() => setInStock(!inStock)}>
              <div className={`w-3 h-3 bg-white rounded-full mt-0.5 transition-transform ${inStock ? "translate-x-4 ml-0.5" : "ml-0.5"}`} />
            </div>
            <span className="text-xs text-gray-600 font-medium">In Stock Only</span>
          </label>
        </div>

        <div className="flex items-center justify-between">
          <p className="text-xs text-gray-500"><span className="font-semibold text-gray-700">{total}</span> products found</p>
          {(search || category || inStock || maxPrice) && (
            <button onClick={() => { setSearch(""); setCategory(""); setInStock(false); setMaxPrice(undefined); }}
              className="text-xs text-indigo-600 hover:text-indigo-800 flex items-center gap-1">
              <X className="w-3 h-3" />Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <RefreshCw className="w-8 h-8 text-indigo-400 animate-spin" />
        </div>
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-48 text-gray-400 gap-2">
          <ShoppingBag className="w-12 h-12" />
          <p className="text-sm">No products found. Try different filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-3 flex-1">
          {items.map(p => (
            <ProductCard key={p.sku} product={p} onClick={() => setSelected(p)} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-4 py-2">
          <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
            className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-sm text-gray-600">Page <strong>{page}</strong> of {totalPages}</span>
          <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
            className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Modal */}
      {selected && (
        <ProductModal product={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
