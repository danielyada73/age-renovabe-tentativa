
import { useState } from "react";
import { useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs, FreeMode } from "swiper/modules";
import { Star, Plus, Minus, ChevronRight, HelpCircle } from "lucide-react";
import { collagenProductDetail } from "../data";
import ProductCard from "../components/ProductCard";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";

export default function ProductPage() {
  const { slug } = useParams();
  const [thumbsSwiper, setThumbsSwiper] = useState<any>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedFlavor, setSelectedFlavor] = useState("Cranberry");
  const [activeTab, setActiveTab] = useState(0);

  const product = collagenProductDetail;

  return (
    <div className="bg-white">
      {/* Promo Bar */}
      <div className="bg-brand-success text-white text-center py-2 px-4">
        <span className="text-[10px] font-black uppercase tracking-[0.2em]">
          PROMOÇÃO ESPECIAL! FRETE GRÁTIS PARA TODO O BRASIL!
        </span>
      </div>

      <div className="container-custom pt-8 lg:pt-16 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Gallery */}
          <div className="flex flex-col gap-4">
            <div className="rounded-[20px] overflow-hidden border border-gray-100 bg-[#f9f8f6]">
              <Swiper
                spaceBetween={10}
                navigation={true}
                thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
                modules={[FreeMode, Navigation, Thumbs]}
                className="product-main-swiper aspect-square"
              >
                {product.images.map((img, i) => (
                  <SwiperSlide key={i}>
                    <img src={img} alt={`${product.name} ${i}`} className="w-full h-full object-contain p-8" />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
            
            <Swiper
              onSwiper={setThumbsSwiper}
              spaceBetween={10}
              slidesPerView={4}
              freeMode={true}
              watchSlidesProgress={true}
              modules={[FreeMode, Navigation, Thumbs]}
              className="product-thumbs-swiper h-24"
            >
              {product.images.map((img, i) => (
                <SwiperSlide key={i} className="cursor-pointer">
                  <div className="w-full h-full rounded-lg overflow-hidden border border-gray-100 bg-[#f9f8f6]">
                    <img src={img} alt={`Thumb ${i}`} className="w-full h-full object-contain p-2" />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Info Side */}
          <div className="flex flex-col gap-6 sticky top-32 h-fit">
            <div>
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-brand-star text-brand-star" />
                ))}
                <span className="text-xs font-bold text-gray-400 ml-2">4.9 (128 reviews)</span>
              </div>
              <h1 className="text-4xl lg:text-5xl font-black text-[#141414] tracking-tighter uppercase mb-4 leading-tight">
                {product.name}
              </h1>
              <p className="text-brand-success font-bold text-sm uppercase tracking-widest">
                {product.tagline}
              </p>
            </div>

            <div className="flex flex-col gap-1 border-y border-gray-100 py-6">
              <span className="text-sm text-gray-400 font-medium">
                De <span className="line-through">R$ {product.originalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span> por apenas
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-[#117700]">R$ {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                <span className="text-xs font-bold text-[#117700] uppercase tracking-widest">à vista no pix</span>
              </div>
              <p className="text-sm font-bold text-[#333333] mt-2 italic uppercase tracking-wider">
                {product.installments}
              </p>
            </div>

            {/* Flavor Selector */}
            <div className="flex flex-col gap-4">
               <span className="text-xs font-black uppercase tracking-widest text-[#141414]">Sabor: <span className="text-gray-400">{selectedFlavor}</span></span>
               <div className="flex flex-wrap gap-3">
                 {product.flavors.map((flavor) => (
                   <button
                     key={flavor}
                     onClick={() => setSelectedFlavor(flavor)}
                     className={`px-6 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all border ${
                       selectedFlavor === flavor 
                        ? "bg-[#141414] text-white border-[#141414]" 
                        : "bg-white text-gray-500 border-gray-200 hover:border-[#141414]"
                     }`}
                   >
                     {flavor}
                   </button>
                 ))}
               </div>
            </div>

            {/* Quantity */}
            <div className="flex flex-col gap-4">
               <span className="text-xs font-black uppercase tracking-widest text-[#141414]">Quantidade:</span>
               <div className="flex items-center gap-6">
                 <div className="flex items-center border border-gray-200 rounded-lg h-14 px-4 bg-white">
                   <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2 hover:text-[#117700] transition-colors"><Minus className="w-4 h-4" /></button>
                   <span className="w-12 text-center font-black">{quantity}</span>
                   <button onClick={() => setQuantity(quantity + 1)} className="p-2 hover:text-[#117700] transition-colors"><Plus className="w-4 h-4" /></button>
                 </div>
                 <button className="flex-1 btn-primary py-4 rounded-lg bg-[#141414] hover:bg-black">
                   Comprar Agora
                 </button>
               </div>
            </div>
          </div>
        </div>

        {/* Benefits Section */}
        <section className="mt-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-black text-[#141414] tracking-tighter uppercase mb-4">
              TRATAMENTO ANTI-IDADE
            </h2>
            <p className="text-[#333333] max-w-2xl mx-auto font-medium leading-relaxed uppercase tracking-tighter text-sm">
              TENHA UMA PELE MAIS JOVEM, SEM RUGAS E SEM LINHA DE EXPRESSÃO! RENOVE SUA PELE COM O COLÁGENO MAIS EFICAZ DO BRASIL!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {product.benefits.map((benefit, i) => (
              <div key={i} className="bg-[#f9f8f6] p-10 rounded-[20px] border border-[#e5e5e5]">
                 <h3 className="text-xl font-black text-[#141414] uppercase tracking-tighter mb-4">{benefit.title}</h3>
                 <p className="text-sm text-[#333333] leading-relaxed font-medium">
                   {benefit.description}
                 </p>
              </div>
            ))}
          </div>
        </section>

        {/* Usage Section */}
        <section className="mt-20 bg-[#141414] text-white p-12 lg:p-20 rounded-[30px] flex flex-col lg:flex-row items-center gap-12 text-center lg:text-left overflow-hidden relative">
          <div className="lg:w-1/2 flex flex-col gap-6 relative z-10">
            <h2 className="text-3xl lg:text-5xl font-black tracking-tighter uppercase leading-none">
              Você vai precisar de <br/> <span className="text-brand-gold italic">apenas 1 Scoop</span> por dia!
            </h2>
            <p className="text-gray-400 font-medium text-lg max-w-md">
              O consumo é indicado sempre após a refeição. Podendo ser após seu café da manhã ou após o almoço.
            </p>
            <button className="bg-white text-black btn-primary min-w-[280px] rounded-lg">Comprar Agora</button>
          </div>
          <div className="lg:w-1/2 relative z-10">
            <img 
              src="https://renovabe.com.br/cdn/shop/files/colageno-verisol-cranberry-img-sessao-galeria-unit-4.png?v=1768836388" 
              alt="Usage" 
              className="w-full max-w-sm mx-auto animate-float"
            />
          </div>
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        </section>

        {/* FAQ Section */}
        <section className="mt-32">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="bg-[#141414] text-white p-4 rounded-full mb-6">
              <HelpCircle className="w-8 h-8" />
            </div>
            <h2 className="text-3xl lg:text-4xl font-black text-[#141414] tracking-tighter uppercase mb-4">
              PRECISA DE AJUDA?
            </h2>
            <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">
              PERGUNTAS FREQUENTES
            </p>
          </div>

          <div className="max-w-3xl mx-auto flex flex-col gap-4">
            {product.faq.map((item, i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm">
                 <button 
                   className="w-full p-6 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                   onClick={() => setActiveTab(activeTab === i ? -1 : i)}
                 >
                   <span className="font-black text-sm uppercase tracking-tighter">{item.question}</span>
                   <ChevronRight className={`w-5 h-5 transition-transform duration-300 ${activeTab === i ? 'rotate-90' : ''}`} />
                 </button>
                 <AnimatePresence>
                   {activeTab === i && (
                     <motion.div
                       initial={{ height: 0, opacity: 0 }}
                       animate={{ height: "auto", opacity: 1 }}
                       exit={{ height: 0, opacity: 0 }}
                       className="overflow-hidden"
                     >
                       <div className="p-6 pt-0 text-sm text-gray-500 leading-relaxed border-t border-gray-50">
                         {item.answer}
                       </div>
                     </motion.div>
                   )}
                 </AnimatePresence>
              </div>
            ))}
          </div>
        </section>

        {/* Related Products */}
        <section className="mt-32">
          <div className="text-center mb-16 px-4">
             <h2 className="text-3xl lg:text-4xl font-black text-[#141414] tracking-tighter uppercase mb-2">
              Você também pode gostar...
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
            {product.relatedProducts.map((rel) => (
              <div key={rel.id}>
                <ProductCard product={rel as any} />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
