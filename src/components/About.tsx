import { Flame, Heart, Award } from "lucide-react";
import charcoalImage from "@/assets/charcoal-grill.jpg";

const About = () => {
  const features = [
    {
      icon: Flame,
      title: "Real Charcoal Grilling",
      description: "We use authentic charcoal grills to achieve that smoky, rich flavor you can't get anywhere else.",
    },
    {
      icon: Heart,
      title: "Made With Love",
      description: "Every dish is prepared with care using traditional family recipes passed down through generations.",
    },
    {
      icon: Award,
      title: "Premium Quality",
      description: "We source only the finest cuts of meat and freshest ingredients for an unforgettable experience.",
    },
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <div className="order-2 lg:order-1 animate-fade-in">
            <div className="relative rounded-lg overflow-hidden shadow-2xl">
              <img
                src={charcoalImage}
                alt="Charcoal grilling"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
            </div>
          </div>

          {/* Content Side */}
          <div className="order-1 lg:order-2 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold font-['Playfair_Display'] mb-6 text-foreground">
              Our Story
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              FireFlame Grill was born from a passion for authentic grilled cuisine and the desire to 
              bring traditional shashlik and kebab recipes to our community. Our journey began with 
              a simple charcoal grill and a family recipe book.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Today, we're proud to serve mouthwatering dishes prepared the old-fashioned way — 
              over real charcoal flames, with hand-selected meats and spices that create flavors 
              you'll never forget.
            </p>

            <div className="space-y-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-lg bg-card border border-border hover:border-primary transition-colors"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
