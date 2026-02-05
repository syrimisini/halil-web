import { motion } from "motion/react";
import { CheckCircle2, ArrowRight, Award, Users, Target, Clock, Trophy } from "lucide-react";
import { Link } from "react-router-dom";
import HeroSlideshow from "@/app/components/HeroSlideshow";

const About = () => {
  const images = [
    "https://images.unsplash.com/photo-1577561776790-1a20c419b1a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnRlcmlvciUyMGRlc2lnbmVyJTIwYXJjaGl0ZWN0JTIwcGxhbm5pbmclMjBibHVlcHJpbnRzfGVufDF8fHx8MTc2OTU0MDcyNHww&ixlib=rb-4.1.0&q=80&w=1920",
    "https://images.unsplash.com/photo-1765378025255-5c2ff04563f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmFsJTIwcGxhbm5pbmclMjB0ZWFtfGVufDF8fHx8MTc2OTU0MDMxOXww&ixlib=rb-4.1.0&q=80&w=1920",
    "https://images.unsplash.com/photo-1752061143411-be6ac33ec798?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBjcmFmdHNtYW5zaGlwJTIwZGV0YWlsfGVufDF8fHx8MTc2OTU0MDMxOXww&ixlib=rb-4.1.0&q=80&w=1920"
  ];

  const values = [
    {
      icon: <Award className="w-10 h-10 text-amber-500" />,
      title: "Exzellenz",
      text: "Wir geben uns nicht mit dem Durchschnitt zufrieden. Unser Ziel ist stets das perfekte Ergebnis."
    },
    {
      icon: <Users className="w-10 h-10 text-amber-500" />,
      title: "Partnerschaft",
      text: "Wir arbeiten eng mit unseren Kunden zusammen und verstehen uns als Partner auf Augenhöhe."
    },
    {
      icon: <Target className="w-10 h-10 text-amber-500" />,
      title: "Präzision",
      text: "Genauigkeit bis ins kleinste Detail ist für uns kein Versprechen, sondern Standard."
    }
  ];

  const history = [
    { year: "2010", title: "Gründung", text: "Start als kleines Handwerksunternehmen in einer Garage." },
    { year: "2015", title: "Expansion", text: "Erweiterung des Teams auf 10 Mitarbeiter und Umzug in neue Büros." },
    { year: "2019", title: "Großprojekte", text: "Erste Realisierung von gewerblichen Großprojekten." },
    { year: "2024", title: "Marktführer", text: "Etabliert als einer der führenden Anbieter für Luxussanierungen." }
  ];

  return (
    <section id="ueber-uns">
      <HeroSlideshow
        images={images}
        height="h-[60vh] min-h-[500px]"
        title={
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
            Über uns
          </h1>
        }
        subtitle="Qualität, Präzision und Zuverlässigkeit – das sind die Werte, die uns antreiben."
      />

      {/* Main Intro */}
      <div className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:w-1/2 relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1752061143411-be6ac33ec798?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBjcmFmdHNtYW5zaGlwJTIwZGV0YWlsfGVufDF8fHx8MTc2OTU0MDMxOXww&ixlib=rb-4.1.0&q=80&w=800"
                  alt="Craftsmanship"
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-xl shadow-xl border border-slate-100 hidden md:block">
                <div className="flex items-center gap-4">
                  <div className="bg-amber-100 p-3 rounded-full text-amber-600">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 font-medium">Erfolgreiche Projekte</p>
                    <p className="text-2xl font-bold text-slate-900">50+</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:w-1/2"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                Leidenschaft für das Handwerk
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Bei H&L stehen Ihre Wünsche im Mittelpunkt. Wir verstehen, dass eine Renovierung oder ein Umbau mehr ist als nur eine Baustelle – es ist die Verwirklichung Ihres persönlichen Lebenstraums.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Unser Team aus erfahrenen Handwerkern und Planern arbeitet Hand in Hand, um höchste Standards zu gewährleisten. Wir versprechen Ihnen nicht nur ein perfektes Ergebnis, sondern auch einen reibungslosen Ablauf.
              </p>
              
              <ul className="space-y-4 mb-8">
                {["Individuelle Beratung vor Ort", "Transparente Kostenaufstellung", "Termingerechte Fertigstellung", "Nachhaltige Materialien"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                    <span className="text-slate-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>

              <Link to="/contact" className="inline-flex items-center gap-2 text-amber-600 font-bold hover:gap-3 transition-all">
                Kontaktieren Sie uns <ArrowRight size={20} />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Our Values */}
      <div className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Unsere Werte</h2>
            <div className="w-20 h-1 bg-amber-500 mx-auto rounded-full mb-6" />
            <p className="text-slate-600">Das Fundament unserer täglichen Arbeit.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((val, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center hover:transform hover:-translate-y-1 transition-all duration-300">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-amber-50 rounded-full mb-6 text-amber-500">
                  {val.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{val.title}</h3>
                <p className="text-slate-600 leading-relaxed">{val.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* History / Timeline */}
      <div className="py-24 bg-white">
        <div className="container mx-auto px-6">
           <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Unsere Geschichte</h2>
            <div className="w-20 h-1 bg-amber-500 mx-auto rounded-full mb-6" />
            <p className="text-slate-600">Ein Blick zurück auf unseren Weg.</p>
          </div>

          <div className="relative">
             {/* Line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-slate-200" />
            
            <div className="space-y-12">
              {history.map((item, index) => (
                <div key={index} className={`flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                  <div className="w-full md:w-1/2 p-6">
                     <div className={`flex flex-col ${index % 2 === 0 ? 'md:items-start' : 'md:items-end'} items-center`}>
                        <span className="text-5xl font-bold text-amber-500 mb-2">{item.year}</span>
                        <div className={`bg-white p-6 rounded-2xl shadow-lg border border-slate-100 max-w-md w-full relative z-10 ${index % 2 === 0 ? 'text-left' : 'text-right'}`}>
                           <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                           <p className="text-slate-600">{item.text}</p>
                           {/* Arrow for timeline box */}
                           <div className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-t border-l border-slate-100 transform rotate-45 ${index % 2 === 0 ? '-right-2 border-t-0 border-l-0 border-b border-r' : '-left-2'}`} />
                        </div>
                     </div>
                  </div>
                   {/* Dot on line */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-amber-500 rounded-full border-4 border-white shadow hidden md:block" style={{ top: `${(index * 25) + 12}%` }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Team / Image Section */}
      <div className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
             <img src="https://images.unsplash.com/photo-1734580360396-19648e9b2a8e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwY29uc3RydWN0aW9uJTIwdGVhbSUyMHNtaWxpbmd8ZW58MXx8fHwxNzY5NjE0NDA1fDA&ixlib=rb-4.1.0&q=80&w=1920" alt="Team Background" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-slate-900/80" />
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Unser Team ist unsere Stärke</h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto mb-10">
            Hinter jedem erfolgreichen Projekt stehen engagierte Menschen. Wir sind stolz auf unsere qualifizierten Mitarbeiter, die jeden Tag ihr Bestes geben.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto mt-12">
            {[
                { number: "15+", label: "Jahre Erfahrung" },
                { number: "2", label: "Fachkräfte" },
                { number: "50+", label: "Projekte" },
                { number: "1", label: "Standorte" },
            ].map((stat, i) => (
                <div key={i} className="text-center">
                    <div className="text-4xl font-bold text-amber-500 mb-2">{stat.number}</div>
                    <div className="text-slate-400 font-medium">{stat.label}</div>
                </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
};

export default About;
