import { Instagram } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

export default function InstagramSection() {
  const posts = [
    "https://renovabe.com.br/cdn/shop/files/Gemini_Generated_Image_d5uwnsd5uwnsd5uw.png?v=1766341897&width=400",
    "https://renovabe.com.br/cdn/shop/files/Gemini_Generated_Image_l8x9sfl8x9sfl8x9.png?v=1766341897&width=400",
    "https://renovabe.com.br/cdn/shop/files/Gemini_Generated_Image_m9y0tgm9y0tgm9y0.png?v=1766341897&width=400",
    "https://renovabe.com.br/cdn/shop/files/Gemini_Generated_Image_n0z1uhn0z1uhn0z1.png?v=1766341897&width=400",
    "https://renovabe.com.br/cdn/shop/files/Gemini_Generated_Image_p1a2vip1a2vip1a2.png?v=1766341897&width=400",
    "https://renovabe.com.br/cdn/shop/files/Gemini_Generated_Image_q2b3wjq2b3wjq2b3.png?v=1766341897&width=400",
    "https://renovabe.com.br/cdn/shop/files/Gemini_Generated_Image_r3c4xkr3c4xkr3c4.png?v=1766341897&width=400",
    "https://renovabe.com.br/cdn/shop/files/Gemini_Generated_Image_s4d5yls4d5yls4d5.png?v=1766341897&width=400",
    "https://renovabe.com.br/cdn/shop/files/Gemini_Generated_Image_t5e6zmt5e6zmt5e6.png?v=1766341897&width=400",
  ];

  return (
    <section className="py-20 bg-gray-50 overflow-hidden">
      <div className="container-custom">
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="text-2xl lg:text-3xl font-black text-black tracking-tighter uppercase mb-2">
            Acompanhe a gente no Instagram!
          </h2>
          <span className="text-xl font-bold mb-2">agesolutions</span>
          <p className="text-gray-500 font-bold uppercase tracking-widest text-sm mb-8">
            Soluções para beleza! 💎
          </p>
        </div>

        <Swiper
          modules={[Autoplay]}
          spaceBetween={12}
          slidesPerView={2.2}
          loop={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: { slidesPerView: 4.5 },
            1024: { slidesPerView: 7.5 },
          }}
          className="instagram-carousel !overflow-visible"
        >
          {posts.map((post, i) => (
            <SwiperSlide key={i}>
              <a 
                href="https://instagram.com/agesolutions" 
                target="_blank" 
                rel="noreferrer"
                className="relative aspect-square block group overflow-hidden rounded-xl border border-gray-100 bg-white"
              >
                <img 
                  src={post} 
                  alt={`Instagram post ${i + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Instagram className="text-white w-6 h-6" />
                </div>
              </a>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="mt-12 flex justify-center">
          <a 
            href="https://instagram.com/agesolutions" 
            target="_blank" 
            rel="noreferrer"
            className="btn-primary min-w-[280px]"
          >
            Siga a @agesolutions
          </a>
        </div>
      </div>
    </section>
  );
}
