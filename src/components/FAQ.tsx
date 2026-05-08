import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "../lib/utils";

const faqData = [
  {
    question: "Como e onde comprar?",
    answer: "Você pode comprar Age Solutions por nossa loja oficial (agesolutions.com.br) ou por nossas lojas oficiais nos principais marketplaces: Mercado Livre (loja oficial), Shopee e Magalu. Além disso estamos nas maiores farmácias do país como Drogaria São Paulo, Raia Drogasil, Pacheco, Panvel e Pague Menos."
  },
  {
    question: "Qual o prazo de entrega?",
    answer: "Enviamos todos os pedidos em até 1 dia útil após a confirmação do pagamento, garantindo agilidade máxima no despacho. Nossa logística é eficiente e parceira dos principais transportadores do país, o que assegura entregas rápidas e seguras em qualquer região do Brasil."
  },
  {
    question: "Quais as formas de pagamento?",
    answer: "O pagamento pode ser realizado à vista por Pix (5% de desconto), boleto bancário ou cartão de crédito. Você também pode parcelar suas compras em até 12x no cartão de crédito. Aceitamos as bandeiras: Amex, American Express, Elo, Mastercard, Visa, HiperCard e Discovery."
  },
  {
    question: "São produtos confiáveis?",
    answer: "Essa dúvida é super comum. Nossos produtos são desenvolvidos rigorosamente dentro das normas da ANVISA, com matéria-prima importada e certificada internacionalmente, incluindo selos de qualidade reconhecidos globalmente. Cada lote passa por testes de pureza e eficácia."
  },
  {
    question: "Posso acompanhar meu pedido?",
    answer: "Ao acessar a área do cliente, você pode acompanhar o seu pedido em todas as etapas. Você também receberá o código de rastreio via canais digitais (Whatsapp, E-mail) assim que o pedido for enviado."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
          <div className="text-left">
            <h2 className="text-3xl lg:text-[42px] font-bold text-brand-foreground leading-tight mb-6">
              Tem alguma dúvida?<br/>
              A gente responde.
            </h2>
            <p className="text-gray-500 text-lg">
              As perguntas mais comuns para você comprar com tranquilidade e confiança.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {faqData.map((item, index) => (
              <div 
                key={index}
                className="border border-gray-100 rounded-xl overflow-hidden bg-white hover:border-gray-300 transition-colors"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left"
                >
                  <span className="font-bold text-base lg:text-lg text-brand-foreground">
                    {item.question}
                  </span>
                  <ChevronDown className={cn(
                    "w-5 h-5 text-gray-400 transition-transform duration-300",
                    openIndex === index && "rotate-180"
                  )} />
                </button>
                <div className={cn(
                  "overflow-hidden transition-all duration-300 ease-in-out",
                  openIndex === index ? "max-h-[300px] opacity-100" : "max-h-0 opacity-0"
                )}>
                  <p className="px-6 pb-6 text-gray-500 text-sm lg:text-base leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
