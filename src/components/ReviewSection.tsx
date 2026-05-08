import { Heart, Check } from "lucide-react";

export default function ReviewSection() {
  const benefits = [
    "Fórmulas com Ciência Aplicada",
    "Transparência Radical nos Ativos",
    "Qualidade Exigente e Curadoria",
    "Autocuidado Possível e Sustentável"
  ];

  return (
    <section className="py-20 bg-black text-white overflow-hidden">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center text-left">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl lg:text-[50px] font-extrabold leading-[1.1] mb-8 uppercase tracking-tighter">
              Beleza e performance <br/>
              <span className="text-brand-gold font-light italic">de dentro para fora</span>
            </h2>

            <div className="bg-white/5 border border-white/10 p-8 rounded-[30px] flex items-start gap-4 mb-10">
              <img 
                src="https://renovabe.com.br/cdn/shop/files/Gemini_Generated_Image_d5uwnsd5uwnsd5uw.png?v=1766341897&width=375" 
                alt="User" 
                className="w-16 h-16 rounded-full object-cover border-2 border-brand-gold/30"
              />
              <p className="italic text-sm lg:text-base leading-relaxed text-gray-300">
                “A Age Solutions nasceu para simplificar o autocuidado com uma regra clara: resultado real exige fórmula certa + rotina possível. Nosso compromisso é ajudar-te a construir um plano de autocuidado realista e sustentável.”
              </p>
            </div>

            <button className="btn-primary min-w-[280px]">
              Conheça Nossa História
            </button>

            <div className="flex items-center gap-2 text-xs uppercase tracking-widest mt-6 opacity-60">
              <Heart className="w-4 h-4 fill-white" />
              <p><strong>+562.179</strong> RESULTADOS COMPROVADOS</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 border-t border-white/10 pt-8 mt-12">
              {benefits.map((benefit, i) => (
                <div key={i} className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-widest">
                  <div className="w-5 h-5 rounded-full bg-brand-success flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                  {benefit}
                </div>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2 grid grid-cols-2 gap-4">
             <img 
              src="https://renovabe.com.br/cdn/shop/files/Gemini_Generated_Image_4l833j4l833j4l83.jpg?v=1766339807&width=750" 
              alt="Collagen 1" 
              className="rounded-2xl w-full aspect-square object-cover"
            />
            <img 
              src="https://renovabe.com.br/cdn/shop/files/Gemini_Generated_Image_wpikzewpikzewpik.jpg?v=1766339874&width=750" 
              alt="Collagen 2" 
              className="rounded-2xl w-full aspect-[4/5] object-cover mt-8"
            />
            <img 
              src="https://renovabe.com.br/cdn/shop/files/colageno_tangerina_1.jpg?v=1766339808&width=750" 
              alt="Collagen 3" 
              className="rounded-2xl w-full aspect-[4/5] object-cover -mt-8"
            />
            <div className="aspect-square rounded-2xl overflow-hidden relative group cursor-pointer bg-white/10 mt-8">
               <video 
                src="https://renovabe.com.br/cdn/shop/videos/c/vp/2bb31faf32e64447ae3371eb92738efd/2bb31faf32e64447ae3371eb92738efd.HD-720p-1.6Mbps-65607075.mp4" 
                muted loop autoPlay playsInline
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
