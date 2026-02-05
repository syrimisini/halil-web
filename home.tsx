import { Link } from "react-router-dom";
import HeroSlideshow from "@/app/components/HeroSlideshow";
import { motion } from "motion/react";
import { ArrowRight, Star, ShieldCheck, Clock, HeartHandshake } from "lucide-react";

const Home = () => {
  const heroImages = [
    "https://images.unsplash.com/photo-1758998202918-d921125a700f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBpbnRlcmlvciUyMHJlbm92YXRpb24lMjBsdXh1cnl8ZW58MXx8fHwxNzY5NTQwMzE5fDA&ixlib=rb-4.1.0&q=80&w=1920",
    "https://images.unsplash.com/photo-1638454668466-e8dbd5462f20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtb2Rlcm4lMjBhcGFydG1lbnQlMjBpbnRlcmlvcnxlbnwxfHx8fDE3Njk0OTMyMDh8MA&ixlib=rb-4.1.0&q=80&w=1920",
    "https://images.unsplash.com/photo-1725042893312-5ec0dea9e369?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsaXZpbmclMjByb29tJTIwYnJpZ2h0fGVufDF8fHx8MTc2OTU0MDMxOXww&ixlib=rb-4.1.0&q=80&w=1920"
  ];

  const projects = [
    {
      title: "Luxus Küche",
      category: "Komplettsanierung",
      image: "https://images.unsplash.com/photo-1769326541248-5e09a8ace25b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBraXRjaGVuJTIwcmVub3ZhdGlvbiUyMGx1eHVyeXxlbnwxfHx8fDE3Njk2MTQwMjd8MA&ixlib=rb-4.1.0&q=80&w=800",
      link: "/services"
    },
    {
      title: "Wellness Bad",
      category: "Badsanierung",
      image: "https://images.unsplash.com/photo-1758448018619-4cbe2250b9ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiYXRocm9vbSUyMHJlbW9kZWwlMjBtYXJibGV8ZW58MXx8fHwxNzY5NjE0MDI3fDA&ixlib=rb-4.1.0&q=80&w=800",
      link: "/services"
    },
    {
      title: "Modernes Schlafzimmer",
      category: "Innenausbau",
      image: "https://images.unsplash.com/photo-1750420556288-d0e32a6f517b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBiZWRyb29tJTIwaW50ZXJpb3IlMjBkZXNpZ258ZW58MXx8fHwxNzY5NjEwMzk1fDA&ixlib=rb-4.1.0&q=80&w=800",
      link: "/services"
    }
  ];

  const features = [
    {
      icon: <ShieldCheck className="w-10 h-10 text-amber-500" />,
      title: "Höchste Qualität",
      text: "Wir verwenden nur hochwertige Materialien und arbeiten mit zertifizierten Fachkräften."
    },
    {
      icon: <Clock className="w-10 h-10 text-amber-500" />,
      title: "Termintreue",
      text: "Ein detaillierter Zeitplan und professionelles Projektmanagement garantieren pünktliche Fertigstellung."
    },
    {
      icon: <HeartHandshake className="w-10 h-10 text-amber-500" />,
      title: "Transparenz",
      text: "Keine versteckten Kosten. Wir bieten transparente Angebote und offene Kommunikation."
    }
  ];

  const testimonials = [
    {
      text: "H&L hat unsere Erwartungen übertroffen. Von der Planung bis zur Fertigstellung lief alles reibungslos. Unser neues Bad ist ein Traum!",
      author: "Familie Müller",
      location: "München, Komplettsanierung 2024"
    },
    {
      text: "Absolut professionell und zuverlässig. Das Team hat sauber gearbeitet und den Zeitplan exakt eingehalten. Wir genießen unseren neuen Wohnbereich jeden Tag.",
      author: "Thomas Weber",
      location: "Stuttgart, Wohnzimmerausbau"
    },
    {
      text: "Endlich eine Firma, die mitdenkt! Die kreativen Lösungen für unsere Küche waren genial. Die Umsetzung war perfekt und das Team super freundlich.",
      author: "Sarah & Tom",
      location: "Frankfurt, Küchenrenovierung"
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section id="start">
        <HeroSlideshow
          images={heroImages}
          subtitle="Wir verwandeln Ihre Räume in perfekte Meisterwerke. Qualität, Präzision und Zuverlässigkeit sind unser Versprechen."
          title={
            <>
              <span className="inline-block py-1 px-3 border border-white/30 rounded-full text-xs font-semibold uppercase tracking-wider mb-6 bg-white/10 backdrop-blur-sm">
                Handwerk & Leidenschaft
              </span>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
                Räume in <span className="text-amber-400">Meisterwerke</span> <br /> verwandeln
              </h1>
            </>
          }
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact"
              className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white rounded-lg font-bold text-lg transition-all transform hover:scale-105 shadow-lg shadow-amber-500/25"
            >
              Jetzt Beratung anfragen
            </Link>
            <Link
              to="/services"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-lg font-bold text-lg transition-all backdrop-blur-sm"
            >
              Unsere Leistungen
            </Link>
          </div>
        </HeroSlideshow>
      </section>

      {/* Intro Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                Wir schaffen Lebensräume mit Charakter
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Seit über 10 Jahren steht H&L für exzellentes Handwerk und innovative Wohnkonzepte. Unser Anspruch ist es, nicht nur Räume zu renovieren, sondern echte Wohlfühloasen zu schaffen, die Ihren persönlichen Stil widerspiegeln.
              </p>
              <div className="flex gap-8 mb-8 border-l-4 border-amber-500 pl-6">
                <div>
                  <p className="text-4xl font-bold text-slate-900">50+</p>
                  <p className="text-slate-500 text-sm mt-1">Projekte</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-slate-900">100%</p>
                  <p className="text-slate-500 text-sm mt-1">Zufriedenheit</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-slate-900">10+</p>
                  <p className="text-slate-500 text-sm mt-1">Jahre Erfahrung</p>
                </div>
              </div>
              <Link to="/about" className="text-amber-600 font-bold hover:text-amber-700 inline-flex items-center gap-2">
                Mehr über uns erfahren <ArrowRight size={20} />
              </Link>
            </motion.div>
            <motion.div
               initial={{ opacity: 0, x: 30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6 }}
               className="relative"
            >
              <img 
                src="https://images.unsplash.com/photo-1715191620078-300049efa179?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmFsJTIwZGV0YWlscyUyMGNvbnN0cnVjdGlvbnxlbnwxfHx8fDE3Njk2MTQwMjd8MA&ixlib=rb-4.1.0&q=80&w=800" 
                alt="Architectural Details" 
                className="rounded-2xl shadow-xl w-full object-cover h-[500px]"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg max-w-xs hidden md:block">
                <p className="text-slate-700 italic font-medium">"Perfektion liegt im Detail. Wir überlassen nichts dem Zufall."</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Aktuelle Projekte</h2>
            <div className="w-20 h-1 bg-amber-500 mx-auto rounded-full mb-6" />
            <p className="text-slate-600 text-lg">
              Lassen Sie sich inspirieren von einer Auswahl unserer kürzlich fertiggestellten Arbeiten.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative rounded-xl overflow-hidden cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <span className="text-amber-400 text-sm font-bold uppercase tracking-wider mb-2 block">
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-bold text-white mb-4">{project.title}</h3>
                  <Link 
                    to={project.link} 
                    className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors"
                  >
                    Details ansehen <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link 
              to="/services" 
              className="inline-block border-2 border-slate-900 text-slate-900 px-8 py-3 rounded-lg font-bold hover:bg-slate-900 hover:text-white transition-all"
            >
              Alle Leistungen ansehen
            </Link>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors"
              >
                <div className="bg-slate-800 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">
                  {feature.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Das sagen unsere Kunden</h2>
            <div className="w-20 h-1 bg-amber-500 mx-auto rounded-full mb-6" />
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Zufriedene Kunden sind unsere beste Referenz. Hier ein kleiner Auszug aus unseren Bewertungen.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg relative border border-slate-100 flex flex-col h-full"
              >
                <div className="text-amber-500 mb-6 flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} fill="currentColor" className="mr-1" />
                  ))}
                </div>
                <p className="text-slate-700 italic mb-6 leading-relaxed flex-grow">
                  "{testimonial.text}"
                </p>
                <div className="mt-auto">
                  <h4 className="font-bold text-slate-900">{testimonial.author}</h4>
                  <p className="text-slate-500 text-sm">{testimonial.location}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-amber-500 relative overflow-hidden">
        {/* Decorative Circles */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-black/10 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl" />
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Bereit für Veränderung?</h2>
          <p className="text-white/90 text-xl max-w-2xl mx-auto mb-10">
            Vereinbaren Sie jetzt einen unverbindlichen Beratungstermin und lassen Sie uns über Ihr Vorhaben sprechen.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-white text-amber-600 px-10 py-4 rounded-xl font-bold text-lg shadow-xl hover:bg-slate-50 transition-colors"
          >
            Kostenloses Angebot anfordern
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
