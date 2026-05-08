import { motion } from "motion/react";
import { drugstoreLogos } from "../data";

export default function DrugstoreScrolling() {
  return (
    <section className="py-12 bg-white">
      <div className="container-custom">
        <h2 className="text-2xl lg:text-3xl font-bold text-brand-foreground text-center mb-10">
          Onde encontrar
        </h2>
        
        <div className="overflow-hidden whitespace-nowrap relative">
           <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-white to-transparent z-10" />
           <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-white to-transparent z-10" />
           
           <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
            className="inline-flex items-center gap-12 lg:gap-24 px-4"
          >
            {[...drugstoreLogos, ...drugstoreLogos].map((logo, i) => (
              <img 
                key={i} 
                src={logo} 
                alt="Drogaria Logo" 
                className="h-10 lg:h-14 w-auto grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 pointer-events-none"
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
