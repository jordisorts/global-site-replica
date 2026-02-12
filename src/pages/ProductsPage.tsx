import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import productsData from "@/data/products.json";

const ProductsPage = () => {
  const { lang, t } = useLanguage();

  const categories = ["all", "bicycles", "scooters", "others"] as const;

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-8">{t.products.title}</h1>

        <Tabs defaultValue="all">
          <TabsList className="mb-8">
            {categories.map((cat) => (
              <TabsTrigger key={cat} value={cat}>
                {t.products.categories[cat]}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((cat) => {
            const filtered = cat === "all" ? productsData : productsData.filter((p) => p.category === cat);
            return (
              <TabsContent key={cat} value={cat}>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {filtered.map((product) => (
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
              </TabsContent>
            );
          })}
        </Tabs>
      </div>
    </div>
  );
};

export default ProductsPage;
