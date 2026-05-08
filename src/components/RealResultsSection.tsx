import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

export default function RealResultsSection() {
  const videos = [
    { id: "1N42sLtQkKn5z-lkUbrTF1Egsc-Q6bqMg" },
    { id: "1MRM11c2dUm0Pk21RmCkGn7ehU3pFywKf" },
    { id: "1bW4hxFuyH19ejUBco3C2b247gZQBn6jE" },
    { id: "1m6Zaf29goqWhFa2qQ6cmI0OJ3ndR34cs" },
  ];

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-5xl font-black text-black tracking-tighter uppercase mb-2">
            Resultados Reais
          </h2>
          <p className="text-sm lg:text-base font-black text-brand-gold uppercase tracking-[0.2em]">
            VEJA O QUE NOSSOS CLIENTES ESTÃO DIZENDO
          </p>
        </div>

        <Swiper
          modules={[Autoplay]}
          spaceBetween={20}
          slidesPerView={1.2}
          loop={true}
          centeredSlides={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: { slidesPerView: 2.5 },
            1024: { slidesPerView: 4.5 },
          }}
          className="video-carousel"
        >
          {videos.map((video, index) => (
            <SwiperSlide key={index}>
              <div className="aspect-[9/16] bg-gray-100 rounded-[20px] overflow-hidden border border-gray-200">
                 <iframe 
                   src={`https://drive.google.com/file/d/${video.id}/preview`} 
                   className="w-full h-full"
                   allow="autoplay"
                 />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
