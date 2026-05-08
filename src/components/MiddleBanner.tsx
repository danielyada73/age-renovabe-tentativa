export default function MiddleBanner() {
  return (
    <section className="py-12 bg-white">
      <div className="container-custom">
        <a href="#" className="block relative rounded-2xl overflow-hidden group">
          <picture>
            <source media="(max-width: 768px)" srcSet="https://renovabe.com.br/cdn/shop/files/ESTATICO-MOBILE_SERUNS.jpg?v=1768419727" />
            <img 
              src="https://renovabe.com.br/cdn/shop/files/ESTATICO-DESKTOP-SERUNS.jpg?v=1768419727" 
              alt="Skincare Banner" 
              className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </picture>
        </a>
      </div>
    </section>
  );
}
