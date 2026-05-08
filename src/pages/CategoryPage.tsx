
import { useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { collagenCategoryProducts } from "../data";
import { ChevronDown } from "lucide-react";

export default function CategoryPage() {
  const [sortBy, setSortBy] = useState("Populares");

  return (
    <div className="bg-white pb-20">
      {/* Category Banner */}
      <div className="relative w-full aspect-[21/9] lg:aspect-[21/7] overflow-hidden">
        <img 
          src="https://drive.google.com/uc?id=1Ty6gz_sNRs6B9m74oLQySoYHTSZjLTpw" 
          alt="Colágeno Category" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center p-4">
           <div className="flex flex-wrap justify-center gap-4 lg:gap-8 text-white/90 text-center">
             {["Age Solutions", "COLÁGENO", "CREATINA", "COENZIMA", "ÔMEGA 3", "CELLULI", "KITS PROMOCIONAIS"].map((cat, i) => (
               <span key={i} className="text-[10px] lg:text-xs font-black uppercase tracking-[0.2em]">{cat}</span>
             ))}
           </div>
        </div>
      </div>

      <div className="container-custom pt-12 md:pt-20">
        {/* Breadcrumbs / Title */}
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-xs font-black text-gray-300 mb-2">(1)</span>
          <h1 className="text-4xl lg:text-7xl font-black text-black tracking-tighter uppercase mb-4 leading-none">
            COLÁGENO
          </h1>
          <nav className="flex items-center gap-2 text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] text-gray-400">
            <Link to="/" className="hover:text-black">Início</Link>
            <span>/</span>
            <span className="text-black">COLÁGENO</span>
          </nav>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-y border-gray-100 py-6 mb-12 gap-6">
          <span className="text-xs font-black uppercase tracking-widest text-gray-500">
            {collagenCategoryProducts.length} produtos encontrados
          </span>
          
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Ordenar por:</span>
            <div className="relative group">
               <button className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest border border-gray-100 px-4 py-2 rounded-full hover:border-black transition-colors">
                  {sortBy}
                  <ChevronDown className="w-3.5 h-3.5" />
               </button>
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-x-8 lg:gap-y-12">
          {collagenCategoryProducts.map((product) => (
            <div key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
