import { Flame, Heart, Award } from "lucide-react";
import charcoalImage from "@/assets/charcoal-grill.jpg";

const About = () => {
  const features = [
    {
      icon: Flame,
      title: "Настоящий Гриль на Углях",
      description: "Мы используем аутентичные грили на древесном угле для достижения того дымного, насыщенного вкуса, который вы не найдете больше нигде.",
    },
    {
      icon: Heart,
      title: "Приготовлено с Любовью",
      description: "Каждое блюдо готовится с заботой по традиционным семейным рецептам, передаваемым из поколения в поколение.",
    },
    {
      icon: Award,
      title: "Премиальное Качество",
      description: "Мы отбираем только лучшие куски мяса и самые свежие ингредиенты для незабываемых впечатлений.",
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
                alt="Гриль на углях"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
            </div>
          </div>

          {/* Content Side */}
          <div className="order-1 lg:order-2 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold font-['Playfair_Display'] mb-6 text-foreground">
              Наша История
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              FireFlame Grill родился из страсти к аутентичной грильной кухне и желания 
              принести традиционные рецепты шашлыка и кебаба в наше сообщество. Наш путь 
              начался с простого угольного гриля и семейной книги рецептов.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Сегодня мы с гордостью подаем аппетитные блюда, приготовленные по старинке — 
              на настоящем древесном угле, с тщательно отобранным мясом и специями, 
              создающими вкус, который вы никогда не забудете.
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
