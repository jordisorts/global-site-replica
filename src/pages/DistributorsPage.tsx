import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent } from "@/components/ui/card";
import distributorsData from "@/data/distributors.json";
import { MapPin, Phone, Mail } from "lucide-react";

const DistributorsPage = () => {
  const { lang, t } = useLanguage();

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">{t.distributors.title}</h1>
        <p className="text-muted-foreground mb-8">{t.distributors.subtitle}</p>

        {/* Map placeholder */}
        <div className="aspect-[21/9] bg-muted rounded-lg flex items-center justify-center mb-12">
          <div className="text-center text-muted-foreground">
            <MapPin className="h-12 w-12 mx-auto mb-2 opacity-30" />
            <p className="text-sm">Map placeholder</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {distributorsData.map((dist) => (
            <Card key={dist.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-primary font-bold text-lg">S</span>
                </div>
                <h3 className="font-semibold text-foreground mb-1">{dist.name}</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {dist.city}, {dist.country[lang as keyof typeof dist.country]}
                </p>
                <div className="space-y-1.5 text-sm">
                  <a href={`tel:${dist.phone}`} className="flex items-center gap-2 text-muted-foreground hover:text-primary">
                    <Phone className="h-3.5 w-3.5" /> {dist.phone}
                  </a>
                  <a href={`mailto:${dist.email}`} className="flex items-center gap-2 text-muted-foreground hover:text-primary">
                    <Mail className="h-3.5 w-3.5" /> {dist.email}
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DistributorsPage;
