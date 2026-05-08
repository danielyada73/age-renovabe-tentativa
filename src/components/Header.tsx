import { Search, User, ShoppingCart, Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "../lib/utils";
import { Link } from "react-router-dom";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "COLÁGENO", href: "/collections/colageno" },
    { name: "CREATINA", href: "/collections/creatina" },
    { name: "COENZIMA", href: "/collections/coenzima" },
    { name: "ÔMEGA 3", href: "/collections/omega-3" },
    { name: "CELLULI", href: "/collections/celluli" },
    { name: "KITS PROMOCIONAIS", href: "/collections/kits-promocionais" },
  ];

  return (
    <header className="sticky top-0 z-[90] bg-black text-white border-b border-white/10">
      <div className="container-custom">
        <div className="flex items-center justify-between h-[70px] lg:h-[90px] gap-4">
          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 -ml-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Menu className="w-6 h-6 text-white" />
          </button>

          {/* Logo */}
          <div className="flex-1 lg:flex-none flex justify-center lg:justify-start">
            <Link to="/" className="block">
              <span className="text-xl lg:text-3xl font-black tracking-tighter text-white">
                AGE <span className="font-light italic text-brand-gold">Solutions</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-10">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.href}
                className="text-[11px] xl:text-[12px] font-black uppercase tracking-[0.2em] hover:text-brand-gold transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 lg:gap-4 flex-1 lg:flex-none justify-end">
            <button className="p-2 hover:text-brand-gold transition-colors hidden sm:block">
              <Search className="w-5 h-5 stroke-[1.5px]" />
            </button>
            <button className="p-2 hover:text-brand-gold transition-colors hidden sm:block">
              <User className="w-5 h-5 stroke-[1.5px]" />
            </button>
            <button className="p-2 hover:text-brand-gold relative group">
              <ShoppingCart className="w-5 h-5 stroke-[1.5px] group-hover:scale-110 transition-transform" />
              <span className="absolute top-1 right-1 w-4 h-4 bg-brand-gold text-black text-[10px] font-black flex items-center justify-center rounded-full">
                0
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div className={cn(
        "fixed inset-0 z-[110] bg-black transition-transform duration-500 lg:hidden",
        isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-6 flex flex-col h-full">
          <div className="flex justify-between items-center border-b border-white/10 pb-6 mb-10">
             <span className="text-2xl font-black tracking-tighter text-white">
                AGE <span className="font-light italic text-brand-gold text-lg">Solutions</span>
             </span>
              <button 
                onClick={() => setIsMobileMenuOpen(false)} 
                className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center"
              >
                <X className="w-6 h-6" />
              </button>
          </div>
          <nav className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.href}
                className="text-xl font-black uppercase tracking-[0.1em] hover:text-brand-gold active:scale-95 transition-all"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </nav>
          
          <div className="mt-auto pt-10 border-t border-white/10 flex flex-col gap-8">
             <div className="flex items-center gap-4 text-gray-400 group">
                <User className="w-6 h-6" />
                <span className="text-sm font-black uppercase tracking-[0.2em] group-hover:text-white transition-colors">Minha Conta</span>
             </div>
             <div className="flex items-center gap-4 text-gray-400 group">
                <Search className="w-6 h-6" />
                <span className="text-sm font-black uppercase tracking-[0.2em] group-hover:text-white transition-colors">Buscar Produtos</span>
             </div>
          </div>
        </div>
      </div>
    </header>
  );
}
