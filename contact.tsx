import { Phone } from "lucide-react";
import HeroSlideshow from "@/app/components/HeroSlideshow";

const Contact = () => {
  const images = [
    "https://images.unsplash.com/photo-1758193017781-e3aee6c3e359?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920",
    "https://images.unsplash.com/photo-1757262798620-c2cc40cfb440?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920",
    "https://images.unsplash.com/photo-1638454668466-e8dbd5462f20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920",
  ];

  return (
    <section id="kontakt">
      <HeroSlideshow
        images={images}
        height="h-[60vh] min-h-[500px]"
        title={
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
            Kontakt
          </h1>
        }
        subtitle="Wir sind für Sie da. Lassen Sie uns gemeinsam Ihr Projekt verwirklichen."
      />

      <div className="py-24 bg-slate-900 text-white min-h-screen">
        <div className="container mx-auto px-6">
          {/* Flex row with contact info on left, map on right */}
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            {/* Left: Contact Info */}
            <div className="space-y-8 lg:w-1/2">
              <span className="text-amber-500 font-semibold tracking-wider uppercase mb-2 block">
                Kontakt
              </span>

              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Lassen Sie uns Ihr Projekt starten
              </h2>

              <p className="text-slate-300 text-lg mb-12 leading-relaxed">
                Sie haben eine Idee oder benötigen eine
                professionelle Beratung? Kontaktieren Sie uns
                für ein unverbindliches Erstgespräch.
              </p>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-lg">
                  <Phone className="w-6 h-6 text-amber-400" />
                </div>

                <div>
                  <h4 className="text-lg font-semibold mb-1">
                    Rufen Sie uns an
                  </h4>
                  <p className="text-slate-400">
                    Mo-Fr von 08:00 bis 18:00 Uhr
                  </p>
                  <a
                    href="tel:+41793568102"
                    className="text-xl font-bold hover:text-amber-400 transition-colors mt-1 block"
                  >
                    +41 79 356 81 02 <br />
                    +41 76 481 55 58
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-lg">
                  <div className="w-6 h-6 text-amber-400 flex items-center justify-center font-bold">
                    @
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold mb-1">
                    Schreiben Sie uns
                  </h4>
                  <p className="text-slate-400">
                    Wir antworten in der Regel innerhalb von 24h
                  </p>
                  <a
                    href="mailto:info@hl-gipser.ch"
                    className="text-xl font-bold hover:text-amber-400 transition-colors mt-1 block"
                  >
                    info@hl-gipser.ch
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Google Map aligned to bottom with extra height */}
            <div className="lg:w-1/2 rounded-lg overflow-hidden shadow-lg mt-auto">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d512.2257943226649!2d7.843137312368947!3d47.55810296979646!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47904b41c7bd796d%3A0x2bb1ae064c5771cc!2sBahnhofstrasse%2063%2C%204313%20M%C3%B6hlin%2C%20Switzerland!5e1!3m2!1sen!2s!4v1769547512564!5m2!1sen!2s"
                width="100%"
                height="470" // Increased 20px from 450
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;