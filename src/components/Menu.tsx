import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import shashlikImage from "@/assets/shashlik-platter.jpg";
import kebabImage from "@/assets/kebab-variety.jpg";
import lambImage from "@/assets/lamb-kebab.jpg";
import sidesImage from "@/assets/sides.jpg";

const menuCategories = [
  {
    title: "Шашлык",
    description:
      "Традиционные маринованные кусочки мяса, приготовленные на углях",
    image: shashlikImage,
    items: [
      { name: "Классический говяжий шашлык", price: "$14.99", spicy: false },
      { name: "Куриный шашлык", price: "$12.99", spicy: false },
      { name: "Острый шашлык из баранины", price: "$16.99", spicy: true },
      { name: "Ассорти на гриле", price: "$24.99", spicy: false },
    ],
  },
  {
    title: "Кебабы",
    description: "Сочные кебабы из фарша с аутентичными специями",
    image: kebabImage,
    items: [
      { name: "Говяжий люля-кебаб", price: "$13.99", spicy: false },
      { name: "Куриный кебаб", price: "$11.99", spicy: false },
      { name: "Кофта из баранины", price: "$15.99", spicy: true },
      { name: "Овощной кебаб", price: "$9.99", spicy: false },
    ],
  },
  {
    title: "Премиум выбор",
    description: "Специальные блюда и лучшие куски мяса от нашего шефа",
    image: lambImage,
    items: [
      { name: "Рибай шашлык", price: "$22.99", spicy: false },
      { name: "Бараньи отбивные", price: "$19.99", spicy: false },
      { name: "Мясной пир на гриле", price: "$32.99", spicy: false },
      { name: "Цыплёнок гриль целиком", price: "$24.99", spicy: false },
    ],
  },
  {
    title: "Гарниры и дополнения",
    description: "Свежие добавки, чтобы завершить ваш ужин",
    image: sidesImage,
    items: [
      { name: "Овощи на гриле", price: "$5.99", spicy: false },
      { name: "Свежий салат", price: "$4.99", spicy: false },
      { name: "Хумус и пита", price: "$6.99", spicy: false },
      { name: "Чесночный соус", price: "$2.99", spicy: true },
    ],
  },
];

const Menu = () => {
  return (
    <section id="menu" className="py-20 bg-charcoal">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold font-['Playfair_Display'] mb-4 text-foreground">
            Наше меню
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Каждое блюдо готовится с любовью, приправлено до совершенства и
            жарится на настоящих углях
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {menuCategories.map((category, index) => (
            <Card
              key={index}
              className="bg-card border-border overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105 animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-2xl font-['Playfair_Display'] text-foreground">
                  {category.title}
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  {category.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {category.items.map((item, itemIndex) => (
                    <div
                      key={itemIndex}
                      className="flex items-center justify-between py-2 border-b border-border last:border-0"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-foreground font-medium">
                          {item.name}
                        </span>
                        {item.spicy && (
                          <Badge variant="destructive" className="text-xs">
                            Острый
                          </Badge>
                        )}
                      </div>
                      <span className="text-primary font-semibold">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
