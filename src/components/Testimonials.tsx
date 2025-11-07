import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Mitchell",
      rating: 5,
      text: "The best shashlik I've had outside of my grandmother's kitchen! The meat is perfectly seasoned and cooked over real charcoal. You can taste the authenticity in every bite.",
    },
    {
      name: "David Chen",
      rating: 5,
      text: "FireFlame Grill has become our family's favorite spot. The portions are generous, the flavors are incredible, and the atmosphere is warm and inviting. Highly recommend the mixed grill platter!",
    },
    {
      name: "Maria Rodriguez",
      rating: 5,
      text: "As someone who grew up eating traditional kebabs, I can say this place is the real deal. The quality of the meat and the grilling technique are top-notch. A must-visit!",
    },
    {
      name: "James Wilson",
      rating: 5,
      text: "Absolutely phenomenal! The smoky flavor from the charcoal grill makes all the difference. The staff is friendly, and every dish we tried was outstanding. We'll definitely be back!",
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold font-['Playfair_Display'] mb-4 text-foreground">
            What Our Customers Say
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it — hear from the people who love our food
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="bg-card border-border hover:border-primary transition-all duration-300 hover:shadow-lg animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-warm-gold text-warm-gold" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  "{testimonial.text}"
                </p>
                <p className="text-foreground font-semibold">
                  — {testimonial.name}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
