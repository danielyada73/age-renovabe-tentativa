import { Instagram, Facebook, Youtube, MessageCircle, Send } from "lucide-react";

export default function Footer() {
  const categories = ["COLÁGENO", "CREATINA", "COENZIMA", "ÔMEGA 3", "CELLULI", "KITS PROMOCIONAIS"];
  const institutional = ["Sobre Nós", "Formas de Pagamento", "Políticas de Troca e Devolução", "Segurança e Privacidade", "Termos e Condições"];
  const quickLinks = ["Meus pedidos", "Rastrear meu pedido", "Perguntas frequentes", "Minha Conta"];

  return (
    <footer className="bg-brand-foreground text-white pt-20 pb-10">
      <div className="container-custom">
        {/* Newsletter */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 pb-16 border-b border-white/10 mb-16">
          <div className="text-center lg:text-left max-w-xl">
            <h2 className="text-2xl lg:text-3xl font-black mb-2 uppercase tracking-tighter">Newsletter <span className="text-brand-gold">Premium</span></h2>
            <p className="text-gray-500 text-sm lg:text-base font-medium">
              Receba e-mails de promoções, lançamentos de produtos e muito mais diretamente no seu e-mail!
            </p>
          </div>
          <form className="w-full lg:w-auto flex flex-col sm:flex-row gap-3">
             <div className="relative flex-1 lg:w-[250px]">
                <input 
                  type="text" 
                  placeholder="Seu Nome" 
                  className="w-full bg-white/5 border border-white/10 rounded-full py-4 px-8 focus:outline-none focus:border-brand-gold/50 transition-colors text-sm font-bold uppercase tracking-widest placeholder:text-gray-700"
                />
             </div>
             <div className="relative flex-1 lg:w-[300px]">
                <input 
                  type="email" 
                  placeholder="Seu e-mail" 
                  className="w-full bg-white/5 border border-white/10 rounded-full py-4 px-8 focus:outline-none focus:border-brand-gold/50 transition-colors text-sm font-bold uppercase tracking-widest placeholder:text-gray-700"
                />
             </div>
             <button className="btn-primary py-4 px-10 text-[12px]">
               Cadastrar Agora
             </button>
          </form>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div>
            <h3 className="font-black text-xs mb-8 tracking-[0.2em] uppercase text-brand-gold">Categorias</h3>
            <ul className="flex flex-col gap-4 text-[11px] text-gray-500 font-black uppercase tracking-widest">
              {categories.map((item) => (
                <li key={item}><a href="#" className="hover:text-white transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-black text-xs mb-8 tracking-[0.2em] uppercase text-brand-gold">Links Úteis</h3>
            <ul className="flex flex-col gap-4 text-[11px] text-gray-500 font-bold tracking-widest">
              {institutional.map((item) => (
                <li key={item}><a href="#" className="hover:text-white transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-black text-xs mb-8 tracking-[0.2em] uppercase text-brand-gold">Acesso rápido</h3>
            <ul className="flex flex-col gap-4 text-[11px] text-gray-500 font-bold tracking-widest">
              {quickLinks.map((item) => (
                <li key={item}><a href="#" className="hover:text-white transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-black text-xs mb-8 tracking-[0.2em] uppercase text-brand-gold">Relacionamento</h3>
            <div className="text-[12px] text-gray-500 leading-loose mb-8 font-bold uppercase tracking-widest">
              <span className="text-gray-700 text-[10px] block mb-1">Central de Atendimento</span>
              <span className="text-white text-base font-black tracking-tighter">(11) 91634-2268</span>
              <br/><br/>
              <span className="text-gray-700 text-[10px] block mb-1">Horário de atendimento</span>
              Segunda a sexta <br/> das 8h às 18h.
            </div>
            
            <h3 className="font-black text-[10px] mb-4 tracking-[0.2em] uppercase text-gray-700">Redes Sociais</h3>
            <div className="flex items-center gap-4">
               {[Instagram, MessageCircle].map((Icon, i) => (
                 <a key={i} href="#" className="w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-gold hover:text-black hover:border-brand-gold transition-all">
                   <Icon className="w-5 h-5" />
                 </a>
               ))}
               <a href="#" className="w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-gold hover:text-black hover:border-brand-gold transition-all font-black text-xs">
                 TK
               </a>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col items-center lg:items-start lg:flex-row justify-between gap-8">
          <div className="flex flex-col gap-4 text-center lg:text-left">
            <span className="text-xl lg:text-3xl font-black tracking-tighter text-white">
                Age Solution
            </span>
            <p className="text-[10px] text-gray-600 max-w-lg leading-loose uppercase tracking-widest font-bold">
              © 2026 Alpha Group Nutrition LTDA.<br/>
              Rua Frederico Rene de Jaegher, 1085, Sala 4, Rio Bonito, São Paulo - SP, CEP 04826-010. CNPJ: 42.081.426/0001-67
            </p>
            <div className="flex flex-col gap-1">
              <p className="text-[10px] text-white font-black uppercase tracking-widest">
                Age Solutions
              </p>
              <p className="text-[9px] text-gray-700 uppercase font-black tracking-widest">
                Site desenvolvido por ALPHA MARKETING DIGITAL
              </p>
            </div>
          </div>
          <div className="flex flex-col items-center lg:items-end gap-6 text-center lg:text-right">
             <p className="text-[10px] uppercase font-black tracking-[0.2em] text-brand-gold">Formas de Pagamento Aceitas</p>
             <div className="flex flex-wrap justify-center lg:justify-end gap-3 opacity-60 hover:opacity-100 transition-all">
                {["VISA", "MASTERCARD", "AMEX", "DINERS", "DISCOVER", "ELO", "HIPERCARD", "PIX"].map((method) => (
                  <span key={method} className="text-[10px] font-black border border-white/10 bg-white/5 px-3 py-1.5 rounded-full tracking-widest">
                    {method}
                  </span>
                ))}
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
