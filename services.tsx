import { motion } from "motion/react";
import { Hammer, Paintbrush, Ruler, CheckCircle2, MessageSquare, Calendar, HardHat, Home, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import HeroSlideshow from "@/app/components/HeroSlideshow";

const Services = () => {
  const images = [
    "https://images.unsplash.com/photo-1745449563046-f75d0bd28f46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjB0b29scyUyMGNyYWZ0c21hbnNoaXB8ZW58MXx8fHwxNzY5NTQwNzI0fDA&ixlib=rb-4.1.0&q=80&w=1920",
    "https://images.unsplash.com/photo-1752061143411-be6ac33ec798?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBjcmFmdHNtYW5zaGlwJTIwZGV0YWlsfGVufDF8fHx8MTc2OTU0MDMxOXww&ixlib=rb-4.1.0&q=80&w=1920",
    "https://images.unsplash.com/photo-1761986757577-140af8859587?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZW5vdmF0aW9uJTIwd29ya2VyJTIwZmluaXNoaW5nJTIwd2FsbHxlbnwxfHx8fDE3Njk1NDA3MjR8MA&ixlib=rb-4.1.0&q=80&w=1920"
  ];

  const services = [
    {
      icon: <Hammer className="w-8 h-8 text-amber-500" />,
      title: "Renovierung",
      description: "Komplettsanierungen und Renovierungen aus einer Hand. Wir koordinieren alle Gewerke für Sie.",
    },
    {
      icon: <Paintbrush className="w-8 h-8 text-amber-500" />,
      title: "Innenausbau",
      description: "Hochwertige Malerarbeiten, Bodenbeläge und Trockenbau für ein modernes Wohngefühl.",
    },
    {
      icon: <Ruler className="w-8 h-8 text-amber-500" />,
      title: "Planung & Design",
      description: "Detaillierte Planung und individuelles Designkonzept, abgestimmt auf Ihre Wünsche.",
    },
    {
      icon: <CheckCircle2 className="w-8 h-8 text-amber-500" />,
      title: "Bauleitung",
      description: "Professionelle Bauüberwachung garantiert Termintreue und höchste Qualitätsstandards.",
    },
  ];

  const processSteps = [
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "1. Beratung",
      description: "Wir besprechen Ihre Wünsche und Ideen in einem persönlichen Gespräch vor Ort."
    },
    {
      icon: <Ruler className="w-6 h-6" />,
      title: "2. Planung",
      description: "Wir erstellen ein detailliertes Konzept und ein transparentes Angebot."
    },
    {
      icon: <Calendar className="w-6 h-6" />,
      title: "3. Terminierung",
      description: "Gemeinsam legen wir einen Zeitplan fest, der für Sie passt."
    },
    {
      icon: <HardHat className="w-6 h-6" />,
      title: "4. Umsetzung",
      description: "Unsere Fachkräfte führen die Arbeiten präzise und sauber aus."
    },
    {
      icon: <Home className="w-6 h-6" />,
      title: "5. Übergabe",
      description: "Nach erfolgreicher Abnahme übergeben wir Ihnen Ihr neues Traumprojekt."
    }
  ];

  const faqs = [
    {
      question: "Bieten Sie Komplettlösungen an?",
      answer: "Ja, wir übernehmen die komplette Abwicklung von der Planung bis zur Fertigstellung (Schlüsselfertig)."
    },
    {
      question: "Arbeiten Sie mit Festpreisen?",
      answer: "Wir erstellen detaillierte und transparente Angebote. Sofern sich der Leistungsumfang nicht ändert, garantieren wir den vereinbarten Preis."
    },
    {
      question: "Wie lange dauert eine Badsanierung?",
      answer: "In der Regel dauert eine komplette Badsanierung zwischen 2 und 3 Wochen, abhängig vom Umfang der Arbeiten."
    },
    {
      question: "Sind Sie versichert?",
      answer: "Selbstverständlich verfügen wir über alle notwendigen Versicherungen, inklusive einer Betriebshaftpflichtversicherung."
    }
  ];

  const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div className="border-b border-slate-200 last:border-0">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex justify-between items-center py-4 text-left focus:outline-none"
        >
          <span className="font-bold text-slate-800 text-lg">{question}</span>
          {isOpen ? <ChevronUp className="text-amber-500" /> : <ChevronDown className="text-slate-400" />}
        </button>
        <div 
          className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-40 mb-4' : 'max-h-0'}`}
        >
          <p className="text-slate-600 leading-relaxed">{answer}</p>
        </div>
      </div>
    );
  };

  return (
    <section id="leistungen">
      <HeroSlideshow
        images={images}
        height="h-[60vh] min-h-[500px]"
        title={
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
            Unsere Leistungen
          </h1>
        }
        subtitle="Von der ersten Skizze bis zur finalen Übergabe – wir bieten Ihnen ein umfassendes Leistungsspektrum."
      />

      <div className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Maßgeschneiderte Lösungen</h2>
            <div className="w-20 h-1 bg-amber-500 mx-auto rounded-full mb-6" />
            <p className="text-slate-600 text-lg">
              Wir setzen Ihre Vision mit höchster Präzision und handwerklichem Können um.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100 group"
              >
                <div className="mb-6 p-4 bg-amber-50 rounded-xl inline-block group-hover:bg-amber-100 transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Process Section */}
          <div className="bg-white rounded-3xl p-8 md:p-16 shadow-xl mb-24 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-amber-50 rounded-full translate-x-1/2 -translate-y-1/2 opacity-50" />
            <div className="text-center mb-16 relative z-10">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Unser Prozess</h2>
              <p className="text-slate-600">Der Weg zu Ihrem Traumprojekt in 5 einfachen Schritten.</p>
            </div>
            
            <div className="grid md:grid-cols-5 gap-8 relative z-10">
              {processSteps.map((step, index) => (
                <div key={index} className="flex flex-col items-center text-center relative">
                   {/* Connector Line (Hidden on mobile and last item) */}
                  {index < processSteps.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-slate-200 -z-10" />
                  )}
                  
                  <div className="w-16 h-16 bg-white border-2 border-amber-500 rounded-full flex items-center justify-center text-amber-500 mb-6 shadow-sm z-10">
                    {step.icon}
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">{step.title}</h3>
                  <p className="text-sm text-slate-500">{step.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ Section */}
          <div className="max-w-3xl mx-auto mb-24">
             <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Häufig gestellte Fragen</h2>
              <p className="text-slate-600">Antworten auf die wichtigsten Fragen rund um unsere Arbeit.</p>
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
              {faqs.map((faq, index) => (
                <FAQItem key={index} question={faq.question} answer={faq.answer} />
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="bg-slate-900 rounded-3xl p-12 text-center text-white relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-3xl font-bold mb-6">Haben Sie Fragen zu unseren Leistungen?</h2>
              <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
                Wir beraten Sie gerne unverbindlich zu Ihrem Bauvorhaben. Kontaktieren Sie uns für ein erstes Gespräch.
              </p>
              <Link to="/contact" className="inline-block bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-lg font-bold transition-colors">
                Jetzt anfragen
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Services;
