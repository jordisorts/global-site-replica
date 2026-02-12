import { useLanguage } from "@/contexts/LanguageContext";

const AboutPage = () => {
  const { t } = useLanguage();
  return (
    <div className="py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-3xl font-bold text-foreground mb-6">{t.about.title}</h1>
        <p className="text-muted-foreground leading-relaxed">{t.about.content}</p>
      </div>
    </div>
  );
};

export default AboutPage;
