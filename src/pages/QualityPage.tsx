import { useLanguage } from "@/contexts/LanguageContext";

const QualityPage = () => {
  const { t } = useLanguage();
  return (
    <div className="py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-3xl font-bold text-foreground mb-6">{t.quality.title}</h1>
        <p className="text-muted-foreground leading-relaxed">{t.quality.content}</p>
      </div>
    </div>
  );
};

export default QualityPage;
