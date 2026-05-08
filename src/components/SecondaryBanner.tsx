export default function SecondaryBanner() {
  return (
    <section className="py-12 bg-white">
      <div className="container-custom">
        <div className="relative rounded-2xl overflow-hidden bg-[#E7E9EC] min-h-[300px] flex items-center">
          <img 
            src="https://renovabe.com.br/cdn/shop/files/preview_images/484494cbb6e349b188ab013a41a870d3.thumbnail.0000000000.jpg?v=1766440361&width=1920" 
            alt="Background" 
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          />
          <div className="relative z-10 w-full px-8 lg:px-20 py-10 text-center flex flex-col items-center">
            <h2 className="text-3xl lg:text-5xl font-extrabold text-brand-foreground mb-4 uppercase tracking-tighter">
              Tudo o que a <br/> <span className="text-[#008A00]">pele precisa,</span> <br/> todos os dias
            </h2>
            <button className="bg-[#008A00] text-white font-bold py-3 px-10 rounded-full hover:bg-[#006400] transition-colors mt-6 uppercase tracking-widest text-sm">
              Compre Agora
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
