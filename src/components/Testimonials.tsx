import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Сара Митчелл",
      rating: 5,
      text: "Лучший шашлык, который я пробовала за пределами кухни моей бабушки! Мясо идеально приправлено и приготовлено на настоящих углях. Настоящий вкус в каждом кусочке.",
    },
    {
      name: "Дэвид Чен",
      rating: 5,
      text: "FireFlame Grill стал любимым местом нашей семьи. Порции большие, вкус великолепный, атмосфера тёплая и гостеприимная. Очень рекомендую ассорти на гриле!",
    },
    {
      name: "Мария Родригес",
      rating: 5,
      text: "Я выросла на традиционных кебабах, и могу сказать — это место действительно знает своё дело. Качество мяса и техника жарки — на высшем уровне. Обязательно посетите!",
    },
    {
      name: "Джеймс Уилсон",
      rating: 5,
      text: "Абсолютно восхитительно! Дымный аромат от углей делает всё блюдо особенным. Персонал дружелюбный, и каждое блюдо просто превосходно. Мы обязательно вернёмся!",
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold font-['Playfair_Display'] mb-4 text-foreground">
            Что говорят наши гости
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Не верьте нам на слово — послушайте тех, кто уже попробовал нашу
            кухню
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
                    <Star
                      key={i}
                      className="w-5 h-5 fill-warm-gold text-warm-gold"
                    />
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
