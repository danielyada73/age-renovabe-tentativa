import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Category } from "../types";

interface CategoryCardProps {
  category: Category;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link to={`/collections/${category.slug}`} className="block group">
      <div className="relative aspect-[3/4] rounded-[20px] overflow-hidden border border-brand-border group-hover:border-brand-gold/50 transition-all duration-300">
        <img 
          src={category.image} 
          alt={category.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute bottom-6 left-6 right-6">
          <h3 className="text-white font-black text-xs lg:text-sm leading-tight uppercase tracking-[0.15em] mb-4 group-hover:text-brand-gold transition-colors">
            {category.name}
          </h3>
          <div className="flex items-center gap-2 text-white/60 group-hover:text-white transition-colors">
            <span className="text-[10px] font-black uppercase tracking-widest border-b border-transparent group-hover:border-brand-gold">Ver Produtos</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </Link>
  );
}
