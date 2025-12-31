import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Coffee, Cake, UtensilsCrossed, Truck } from "lucide-react";

const services = [
  {
    icon: Coffee,
    title: "Specialty Coffee",
    description:
      "From single-origin pour-overs to silky lattes, experience coffee crafted by passionate baristas using beans roasted in-house.",
    color: "bg-amber-500/10 group-hover:bg-amber-500/20",
    iconColor: "text-amber-600",
  },
  {
    icon: Cake,
    title: "Artisan Desserts",
    description:
      "Indulge in our selection of freshly baked pastries, cakes, and treats made daily by our talented pastry chefs.",
    color: "bg-rose-500/10 group-hover:bg-rose-500/20",
    iconColor: "text-rose-500",
  },
  {
    icon: UtensilsCrossed,
    title: "All-Day Breakfast",
    description:
      "Start your day right with our wholesome breakfast menu featuring farm-fresh ingredients and hearty portions.",
    color: "bg-emerald-500/10 group-hover:bg-emerald-500/20",
    iconColor: "text-emerald-600",
  },
  {
    icon: Truck,
    title: "Delivery Service",
    description:
      "Can't make it to us? We will come to you! Enjoy our food and drinks delivered fresh to your doorstep.",
    color: "bg-blue-500/10 group-hover:bg-blue-500/20",
    iconColor: "text-blue-500",
  },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="cafe-section bg-background">
      <div className="cafe-container">
        <div ref={ref} className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-gold font-medium tracking-widest uppercase mb-4"
          >
            What We Offer
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="cafe-heading"
          >
            Our <span className="text-gradient">Services</span>
          </motion.h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="group relative bg-card rounded-2xl p-8 shadow-soft hover:shadow-card transition-all duration-500 hover:-translate-y-2 overflow-hidden"
            >
              {/* Decorative gradient */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-gold/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div
                className={`w-16 h-16 rounded-2xl ${service.color} flex items-center justify-center mb-6 transition-colors duration-300`}
              >
                <service.icon className={`w-8 h-8 ${service.iconColor}`} />
              </div>
              
              <h3 className="font-display text-xl font-semibold mb-3">
                {service.title}
              </h3>
              
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-gold/0 via-gold to-gold/0 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
