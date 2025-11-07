import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-grill.jpg";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Фоновое изображение с наложением */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Шашлык, жарящийся на углях"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background"></div>
      </div>

      {/* Контент */}
      <div className="relative z-10 container mx-auto px-4 text-center animate-fade-in-up">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-['Playfair_Display'] mb-6 fire-glow text-foreground">
          Где огонь встречается со вкусом
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Аутентичный шашлык и кебабы, приготовленные на настоящих углях.
          Традиционные рецепты, современная атмосфера.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 transition-all hover:scale-105"
          >
            Заказать
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-primary text-foreground hover:bg-primary hover:text-primary-foreground text-lg px-8 py-6 transition-all hover:scale-105"
          >
            Посмотреть меню
          </Button>
        </div>
      </div>

      {/* Индикатор прокрутки */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-primary rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
