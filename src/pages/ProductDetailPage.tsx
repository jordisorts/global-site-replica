import { useParams, Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import productsData from "@/data/products.json";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

const ProductDetailPage = () => {
  const { lang, t } = useLanguage();
  const { category, slug } = useParams();

  const product = productsData.find((p) => p.category === category && p.slug === slug);

  if (!product) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-2xl font-bold text-foreground">Product not found</h1>
      </div>
    );
  }

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <Breadcrumb className="mb-8">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild><Link to={`/${lang}`}>{t.breadcrumb.home}</Link></BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink asChild><Link to={`/${lang}/products`}>{t.products.title}</Link></BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink>{t.products.categories[category as keyof typeof t.products.categories]}</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{product.name[lang as keyof typeof product.name]}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div>
            <div className="aspect-square bg-muted rounded-lg flex items-center justify-center mb-4">
              <img src="/placeholder.svg" alt={product.name[lang as keyof typeof product.name]} className="w-24 h-24 opacity-30" />
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="aspect-square bg-muted rounded flex items-center justify-center">
                  <img src="/placeholder.svg" alt="" className="w-8 h-8 opacity-20" />
                </div>
              ))}
            </div>
          </div>

          {/* Details */}
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-4">{product.name[lang as keyof typeof product.name]}</h1>
            <p className="text-muted-foreground leading-relaxed">{product.description[lang as keyof typeof product.description]}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
