import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Coffee, Heart, Award, Users } from "lucide-react";

const features = [
  {
    icon: Coffee,
    title: "Artisan Coffee",
    description: "Ethically sourced beans roasted to perfection daily",
  },
  {
    icon: Heart,
    title: "Made with Love",
    description: "Every dish crafted with passion and care",
  },
  {
    icon: Award,
    title: "Award Winning",
    description: "Recognized for excellence in quality and service",
  },
  {
    icon: Users,
    title: "Community Hub",
    description: "A gathering place for friends, families, and dreamers",
  },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="cafe-section bg-gradient-warm">
      <div className="cafe-container">
        <div ref={ref} className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="text-gold font-medium tracking-widest uppercase mb-4">
              Our Story
            </p>
            <h2 className="cafe-heading mb-6">
              More Than Just a
              <span className="text-gradient"> Coffee Shop</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Nestled in the heart of the city, Brew & Bean was born from a simple 
              dream: to create a space where the aroma of freshly roasted coffee 
              mingles with the warmth of genuine hospitality.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Since 2020, we have been serving not just coffee, but moments of 
              comfort, inspiration, and connection. Every cup we pour and every 
              pastry we bake carries our commitment to quality and our love for 
              this craft.
            </p>
          </motion.div>

          {/* Features Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="group bg-card rounded-2xl p-6 shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-gold/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
