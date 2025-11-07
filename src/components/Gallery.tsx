import shashlikImage from "@/assets/shashlik-platter.jpg";
import kebabImage from "@/assets/kebab-variety.jpg";
import charcoalImage from "@/assets/charcoal-grill.jpg";
import lambImage from "@/assets/lamb-kebab.jpg";
import sidesImage from "@/assets/sides.jpg";
import heroImage from "@/assets/hero-grill.jpg";

const Gallery = () => {
  const images = [
    {
      src: shashlikImage,
      alt: "Ассорти шашлыков",
      span: "col-span-2 row-span-2",
    },
    { src: kebabImage, alt: "Разнообразие кебабов", span: "col-span-1" },
    { src: charcoalImage, alt: "Жарка на углях", span: "col-span-1" },
    { src: lambImage, alt: "Кебаб из баранины", span: "col-span-1" },
    { src: sidesImage, alt: "Свежие гарниры", span: "col-span-1" },
    { src: heroImage, alt: "Готовка на открытом огне", span: "col-span-2" },
  ];

  return (
    <section id="gallery" className="py-20 bg-charcoal">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold font-['Playfair_Display'] mb-4 text-foreground">
            Галерея
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Визуальный праздник наших гриль-шедевров и подлинного процесса
            приготовления
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {images.map((image, index) => (
            <div
              key={index}
              className={`${image.span} group relative overflow-hidden rounded-lg animate-scale-in cursor-pointer`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="text-foreground font-medium">{image.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
