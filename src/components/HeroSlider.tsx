import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { CreditCard, Truck, ShieldCheck } from "lucide-react";
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

export default function HeroSlider() {
  const banners = [
    {
      id: 1,
      desktop: "https://renovabe.com.br/cdn/shop/files/DIA-DAS-MAES-DESKTOP-PRODUTOS.jpg?v=1777408647&width=1920",
      mobile: "https://renovabe.com.br/cdn/shop/files/DIA-DAS-MAES-MOBILE-PRODUTOS.jpg?v=1777408632&width=750",
      title: "VOCÊ EM ALTA PERFORMANCE",
      href: "#"
    }
  ];

  return (
    <div className="w-full relative group">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{ delay: 5000 }}
        pagination={{ clickable: true }}
        navigation={{
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        }}
        loop={true}
        className="w-full"
      >
        {banners.map((banner) => (
          <SwiperSlide key={banner.id}>
            <a href={banner.href} className="block w-full">
              <picture className="w-full">
                <source media="(max-width: 768px)" srcSet={banner.mobile} />
                <img 
                  src={banner.desktop} 
                  alt={`Banner ${banner.id}`} 
                  className="w-full h-auto object-cover banner-responsive"
                />
              </picture>
            </a>
          </SwiperSlide>
        ))}

        <div className="swiper-button-prev !hidden lg:!flex !w-12 !h-12 !bg-white/80 !rounded-full !after:text-lg after:font-bold opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <div className="swiper-button-next !hidden lg:!flex !w-12 !h-12 !bg-white/80 !rounded-full !after:text-lg after:font-bold opacity-0 group-hover:opacity-100 transition-opacity"></div>
      </Swiper>

      {/* Info Boxes */}
      <div className="bg-black border-t border-white/10 text-white py-10 lg:py-12">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 sm:gap-8">
            <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
              <div className="w-16 h-16 rounded-full bg-brand-gold/10 flex items-center justify-center border border-brand-gold/20">
                <CreditCard className="w-7 h-7 text-brand-gold" />
              </div>
              <div>
                <p className="font-black text-sm lg:text-base uppercase tracking-[0.15em] mb-1">PAGUE COM CARTÃO</p>
                <p className="text-xs text-gray-500 font-medium">em até 12x no crédito</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left px-0 md:px-8 border-y md:border-y-0 md:border-x border-white/5 py-8 md:py-0">
              <div className="w-16 h-16 rounded-full bg-brand-gold/10 flex items-center justify-center border border-brand-gold/20">
                <Truck className="w-7 h-7 text-brand-gold" />
              </div>
              <div>
                <p className="font-black text-sm lg:text-base uppercase tracking-[0.15em] mb-1">FRETE GRÁTIS</p>
                <p className="text-xs text-gray-500 font-medium">para todo Brasil</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
              <div className="w-16 h-16 rounded-full bg-brand-gold/10 flex items-center justify-center border border-brand-gold/20">
                <ShieldCheck className="w-7 h-7 text-brand-gold" />
              </div>
              <div>
                <p className="font-black text-sm lg:text-base uppercase tracking-[0.15em] mb-1">SITE 100% SEGURO</p>
                <p className="text-xs text-gray-500 font-medium">com segurança SSL</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
