import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Адрес",
      content: "ул. Grill 123, кулинарный район, г. Города 12345",
    },
    {
      icon: Phone,
      title: "Телефон",
      content: "(555) 123-4567",
    },
    {
      icon: Mail,
      title: "Электронная почта",
      content: "hello@fireflamegrill.com",
    },
    {
      icon: Clock,
      title: "Часы работы",
      content: "Пн–Вс: 11:00 — 22:00",
    },
  ];

  return (
    <section id="contact" className="py-20 bg-charcoal">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold font-['Playfair_Display'] mb-4 text-foreground">
            Приходите к нам
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Приходите и почувствуйте аутентичные вкусы блюд, приготовленных на
            древесном угле
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-6 animate-fade-in">
            {contactInfo.map((info, index) => (
              <Card key={index} className="bg-card border-border">
                <CardContent className="flex items-center gap-4 pt-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <info.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">
                      {info.title}
                    </h3>
                    <p className="text-muted-foreground">{info.content}</p>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Map Placeholder */}
            <Card className="bg-card border-border overflow-hidden">
              <div className="aspect-video bg-muted flex items-center justify-center">
                <MapPin className="w-16 h-16 text-muted-foreground" />
              </div>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="bg-card border-border animate-fade-in-up">
            <CardHeader>
              <CardTitle className="text-2xl font-['Playfair_Display'] text-foreground">
                Отправьте нам сообщение
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div>
                  <Input
                    placeholder="Ваше имя"
                    className="bg-background border-border text-foreground"
                  />
                </div>
                <div>
                  <Input
                    type="email"
                    placeholder="Ваш email"
                    className="bg-background border-border text-foreground"
                  />
                </div>
                <div>
                  <Input
                    placeholder="Тема"
                    className="bg-background border-border text-foreground"
                  />
                </div>
                <div>
                  <Textarea
                    placeholder="Сообщение"
                    rows={5}
                    className="bg-background border-border text-foreground resize-none"
                  />
                </div>
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  Отправить сообщение
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
