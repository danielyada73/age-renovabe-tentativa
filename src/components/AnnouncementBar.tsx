import { motion } from "motion/react";

export default function AnnouncementBar() {
  const items = [
    "🚚 FRETE GRÁTIS EM COMPRAS A PARTIR DE R$49,90",
    "🚀 ENVIO EM 24H PARA REGIÕES DE SÃO PAULO",
    "🚚 FRETE GRÁTIS EM COMPRAS A PARTIR DE R$49,90",
    "🚀 ENVIO EM 24H PARA REGIÕES DE SÃO PAULO",
    "🚚 FRETE GRÁTIS EM COMPRAS A PARTIR DE R$49,90",
    "🚀 ENVIO EM 24H PARA REGIÕES DE SÃO PAULO",
  ];

  return (
    <div className="bg-black text-white py-2 lg:py-2.5 overflow-hidden whitespace-nowrap border-b border-brand-gold/20 relative">
      <div className="absolute inset-0 bg-brand-gold/5 pointer-events-none" />
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
        className="inline-flex gap-20 px-4"
      >
        {[...items, ...items, ...items].map((item, i) => (
          <span key={i} className="text-[10px] lg:text-[11px] font-black uppercase tracking-[0.2em] flex items-center shrink-0">
            <span className="text-brand-gold mr-3">•</span>
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
