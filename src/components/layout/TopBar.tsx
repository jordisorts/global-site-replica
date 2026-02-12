import { Phone, Mail } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const TopBar = () => {
  const { t } = useLanguage();

  return (
    <div className="bg-primary text-primary-foreground text-sm py-2">
      <div className="container mx-auto px-4 flex justify-end items-center gap-6">
        <a href={`tel:${t.topbar.phone}`} className="flex items-center gap-1.5 hover:opacity-80 transition-opacity">
          <Phone className="h-3.5 w-3.5" />
          <span>{t.topbar.phone}</span>
        </a>
        <a href={`mailto:${t.topbar.email}`} className="flex items-center gap-1.5 hover:opacity-80 transition-opacity">
          <Mail className="h-3.5 w-3.5" />
          <span>{t.topbar.email}</span>
        </a>
      </div>
    </div>
  );
};

export default TopBar;
