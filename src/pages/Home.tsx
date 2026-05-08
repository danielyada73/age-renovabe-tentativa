
import { Link } from "react-router-dom";
import HeroSlider from "../components/HeroSlider";
import ProductCard from "../components/ProductCard";
import CategoryCard from "../components/CategoryCard";
import FAQ from "../components/FAQ";
import RealResultsSection from "../components/RealResultsSection";
import InstagramSection from "../components/InstagramSection";
import { bestSellers, categories, collagenProducts, celluliProducts, coenzimaProducts } from "../data";

export default function Home() {
  return (
    <>
      <div className="bg-black text-center pt-8 border-b border-white/5">
        <span className="text-[10px] font-black text-white/20 uppercase tracking-[0.5em]">(1)</span>
      </div>
      {/* Hero Section */}
      <HeroSlider />

      {/* Mais Vendidos */}
      <section className="py-20">
        <div className="container-custom">
          <div className="text-center mb-16">
             <h2 className="text-3xl lg:text-5xl font-black text-brand-foreground tracking-tighter uppercase mb-4">
              Os produtos mais vendidos
            </h2>
            <p className="text-gray-400 uppercase tracking-widest text-xs font-bold">
              CONFIRA OS PRODUTOS PREFERIDOS DE NOSSOS CLIENTES
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 px-4">
            {bestSellers.map((product) => (
              <div key={product.id}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categorias Section */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
           <div className="text-center mb-16 px-4">
             <h2 className="text-3xl lg:text-5xl font-black text-brand-foreground tracking-tighter uppercase mb-4">
              NOSSAS CATEGORIAS
            </h2>
            <p className="text-gray-400 uppercase tracking-widest text-xs font-bold">
              Navegue pelas categorias de todos os nossos produtos
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
            {categories.map((category) => (
              <div key={category.id}>
                <CategoryCard category={category} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Colágeno Slice */}
      <section className="py-20">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-8 text-center lg:text-left px-4">
            <div className="w-full lg:w-auto">
              <span className="text-brand-success font-bold text-xs uppercase tracking-widest mb-4 block">Colágeno com Ácido Hialurônico</span>
              <h2 className="text-3xl lg:text-5xl font-black text-brand-foreground tracking-tighter uppercase leading-none">
                RENOVE SUA PELE COM O <br/> COLÁGENO <span className="text-gray-400 font-light italic">MAIS EFICAZ</span> DO BRASIL!
              </h2>
            </div>
            <Link to="/collections/colageno" className="w-full lg:w-auto btn-primary py-4 px-12 text-sm">Ver Produtos</Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 px-4">
            {collagenProducts.map((product) => (
              <div key={product.id}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
             {["Diferencial 1", "Diferencial 2", "Diferencial 3"].map((text, i) => (
               <div key={i} className="bg-gray-50 border border-gray-100 p-8 rounded-[20px] text-center">
                  <p className="font-black uppercase tracking-widest text-sm">{text}</p>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Celulli Burn Slice */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-8 text-center lg:text-left px-4">
            <div className="w-full lg:w-auto">
              <span className="text-brand-success font-bold text-xs uppercase tracking-widest mb-4 block">Celulli Burn</span>
              <h2 className="text-3xl lg:text-5xl font-black text-brand-foreground tracking-tighter uppercase leading-none">
                ELIMINE AS CELULITES COM NOSSO <br/> SUPLEMENTO <span className="text-gray-400 font-light italic">100% NATURAL!</span>
              </h2>
            </div>
            <Link to="/collections/celluli" className="w-full lg:w-auto btn-primary py-4 px-12 text-sm">Ver Produtos</Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 px-4">
            {celluliProducts.map((product) => (
              <div key={product.id}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8 px-4 max-w-4xl mx-auto">
             {["Diferencial 1", "Diferencial 2"].map((text, i) => (
               <div key={i} className="bg-white border border-gray-100 p-8 rounded-[20px] text-center">
                  <p className="font-black uppercase tracking-widest text-sm">{text}</p>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Coenzima Q10 Slice */}
      <section className="py-20">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-8 text-center lg:text-left px-4">
            <div className="w-full lg:w-auto">
              <span className="text-brand-success font-bold text-xs uppercase tracking-widest mb-4 block">Coenzima Q10</span>
              <h2 className="text-3xl lg:text-5xl font-black text-brand-foreground tracking-tighter uppercase leading-none">
                CONTROLE DO COLESTEROL <br/> E AÇÃO <span className="text-gray-400 font-light italic">ANTIOXIDANTE</span>
              </h2>
            </div>
            <Link to="/collections/coenzima" className="w-full lg:w-auto btn-primary py-4 px-12 text-sm">Ver Produtos</Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 px-4">
            {coenzimaProducts.map((product) => (
              <div key={product.id}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQ />

      {/* Real Results */}
      <RealResultsSection />

      {/* Instagram */}
      <InstagramSection />
    </>
  );
}
