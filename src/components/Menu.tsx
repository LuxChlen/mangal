import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import shashlikImage from "@/assets/shashlik-platter.jpg";
import kebabImage from "@/assets/kebab-variety.jpg";
import lambImage from "@/assets/lamb-kebab.jpg";
import sidesImage from "@/assets/sides.jpg";

const menuCategories = [
  {
    title: "Shashlik",
    description: "Traditional marinated meat skewers grilled over charcoal",
    image: shashlikImage,
    items: [
      { name: "Classic Beef Shashlik", price: "$14.99", spicy: false },
      { name: "Chicken Shashlik", price: "$12.99", spicy: false },
      { name: "Spicy Lamb Shashlik", price: "$16.99", spicy: true },
      { name: "Mixed Grill Platter", price: "$24.99", spicy: false },
    ],
  },
  {
    title: "Kebabs",
    description: "Succulent ground meat kebabs with authentic spices",
    image: kebabImage,
    items: [
      { name: "Beef Lula Kebab", price: "$13.99", spicy: false },
      { name: "Chicken Kebab", price: "$11.99", spicy: false },
      { name: "Lamb Kofta", price: "$15.99", spicy: true },
      { name: "Vegetable Kebab", price: "$9.99", spicy: false },
    ],
  },
  {
    title: "Premium Selection",
    description: "Our chef's special premium cuts and combinations",
    image: lambImage,
    items: [
      { name: "Ribeye Shashlik", price: "$22.99", spicy: false },
      { name: "Lamb Chops", price: "$19.99", spicy: false },
      { name: "Mixed Meat Feast", price: "$32.99", spicy: false },
      { name: "Whole Grilled Chicken", price: "$24.99", spicy: false },
    ],
  },
  {
    title: "Sides & Extras",
    description: "Fresh accompaniments to complete your meal",
    image: sidesImage,
    items: [
      { name: "Grilled Vegetables", price: "$5.99", spicy: false },
      { name: "Fresh Salad", price: "$4.99", spicy: false },
      { name: "Hummus & Pita", price: "$6.99", spicy: false },
      { name: "Garlic Sauce", price: "$2.99", spicy: true },
    ],
  },
];

const Menu = () => {
  return (
    <section id="menu" className="py-20 bg-charcoal">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold font-['Playfair_Display'] mb-4 text-foreground">
            Our Menu
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Every dish is prepared with love, seasoned to perfection, and grilled over authentic charcoal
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
                        <span className="text-foreground font-medium">{item.name}</span>
                        {item.spicy && (
                          <Badge variant="destructive" className="text-xs">
                            Spicy
                          </Badge>
                        )}
                      </div>
                      <span className="text-primary font-semibold">{item.price}</span>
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
