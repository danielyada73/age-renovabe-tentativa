import { Star } from "lucide-react";
import { Link } from "react-router-dom";
import { Product } from "../types";
import { cn } from "../lib/utils";
import { motion } from "motion/react";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link to={`/products/${product.slug}`} className="block h-full">
      <motion.div 
        whileHover={{ y: -4 }}
        className="bg-white border border-brand-border rounded-cards overflow-hidden flex flex-col h-full group transition-all duration-300 hover:shadow-lg"
      >
      <div className="relative aspect-square overflow-hidden bg-[#f9f9f9] flex items-center justify-center p-6">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          <div className="bg-brand-success text-white text-[9px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest shadow-sm">
            FRETE GRÁTIS
          </div>
          {product.discountBadge && (
            <div className="bg-brand-accent text-white text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest shadow-sm w-fit">
              {product.discountBadge}
            </div>
          )}
        </div>
      </div>

      <div className="p-6 flex flex-col flex-1 items-start text-left gap-1">
        <div className="flex items-center gap-1.5 mb-2">
          <div className="flex text-brand-star">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                className={cn(
                  "w-3.5 h-3.5 fill-current",
                  i >= Math.floor(product.rating) && "text-gray-200"
                )} 
              />
            ))}
          </div>
          <span className="text-[12px] font-bold text-gray-300">{product.rating}</span>
        </div>

        <h3 className="text-[15px] font-semibold text-[#333333] line-clamp-2 min-h-[40px] leading-tight mb-2 uppercase tracking-tight">
          {product.name}
        </h3>

        {product.description && (
          <p className="text-[12px] text-gray-400 line-clamp-2 mb-4 leading-relaxed font-normal">
            {product.description}
          </p>
        )}

        <div className="mt-auto w-full">
          <div className="flex flex-col gap-0.5 mb-5">
            {product.originalPrice && (
              <span className="text-[12px] text-gray-400 font-medium">
                De <span className="line-through">R$ {product.originalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span> por apenas
              </span>
            )}
            <div className="flex items-center gap-2">
              <span className="text-2xl font-black text-brand-foreground tracking-tighter">
                R$ {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </span>
              <div className="bg-brand-success/10 text-brand-success text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-widest">
                no pix
              </div>
            </div>
            {product.installments && (
              <p className="text-[12px] text-gray-400 mt-1 font-medium">
                {product.installments}
              </p>
            )}
          </div>

          <button className="w-full btn-primary h-[50px] text-[14px] font-black group-hover:brightness-110">
            Comprar agora
          </button>
        </div>
      </div>
    </motion.div>
  </Link>
  );
}
