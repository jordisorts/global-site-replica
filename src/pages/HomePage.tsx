import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import productsData from "@/data/products.json";
import projectsData from "@/data/projects.json";
import { ArrowRight } from "lucide-react";

const HomePage = () => {
  const { lang, t } = useLanguage();
  const featuredProducts = productsData.filter((p) => p.featured);
  const featuredProjects = projectsData.filter((p) => p.featured);

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-primary py-24 md:py-36">
        <div className="absolute inset-0 bg-[url('/placeholder.svg')] bg-cover bg-center opacity-10" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-4">
            {t.hero.title}
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            {t.hero.subtitle}
          </p>
          <Button asChild size="lg" variant="secondary">
            <Link to={`/${lang}/products`}>
              {t.hero.cta} <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* New Products */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">{t.home.newProducts}</h2>
            <Link to={`/${lang}/products`} className="text-primary font-medium text-sm hover:underline flex items-center gap-1">
              {t.home.viewAll} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <Link key={product.id} to={`/${lang}/products/${product.category}/${product.slug}`}>
                <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full">
                  <div className="aspect-[4/3] bg-muted flex items-center justify-center">
                    <img src="/placeholder.svg" alt={product.name[lang as keyof typeof product.name]} className="w-16 h-16 opacity-30" />
                  </div>
                  <CardContent className="p-4">
                    <Badge className="mb-2 text-xs">{t.products.categories[product.category as keyof typeof t.products.categories]}</Badge>
                    <h3 className="font-semibold text-foreground mb-1">{product.name[lang as keyof typeof product.name]}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">{product.description[lang as keyof typeof product.description]}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Projects */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">{t.home.latestProjects}</h2>
            <Link to={`/${lang}/projects`} className="text-primary font-medium text-sm hover:underline flex items-center gap-1">
              {t.home.viewAll} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProjects.map((project) => (
              <Link key={project.id} to={`/${lang}/projects/${project.slug}`}>
                <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full">
                  <div className="aspect-[4/3] bg-muted flex items-center justify-center">
                    <img src="/placeholder.svg" alt={project.name[lang as keyof typeof project.name]} className="w-16 h-16 opacity-30" />
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-foreground mb-1">{project.name[lang as keyof typeof project.name]}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">{project.description[lang as keyof typeof project.description]}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
