import { Link } from "react-router-dom";
import { useLanguage, Lang } from "@/contexts/LanguageContext";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Youtube, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

const Footer = () => {
  const { lang, t, setLang, langLabel } = useLanguage();

  const langs: Lang[] = ["ca", "es", "en"];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company */}
          <div>
            <h3 className="text-lg font-bold mb-4" style={{ fontFamily: "'Roboto Slab', serif" }}>SEMAB Projects</h3>
            <p className="text-sm opacity-80 mb-4">{t.footer.address}</p>
            <a href="#" className="text-sm underline hover:opacity-80">{t.footer.catalog}</a>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-sm font-bold mb-4 uppercase">{t.footer.newsletter}</h4>
            <div className="flex gap-2">
              <Input
                placeholder={t.footer.newsletterPlaceholder}
                className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 text-sm"
              />
              <Button variant="secondary" size="sm">{t.footer.subscribe}</Button>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-sm font-bold mb-4 uppercase">Social</h4>
            <div className="flex gap-3">
              {[Youtube, Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="hover:opacity-70 transition-opacity">
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links & Language */}
          <div>
            <h4 className="text-sm font-bold mb-4 uppercase">{t.nav.home}</h4>
            <div className="flex flex-col gap-2 text-sm">
              <Link to={`/${lang}/legal`} className="hover:opacity-80">{t.footer.legalNotice}</Link>
              <Link to={`/${lang}/quality`} className="hover:opacity-80">{t.footer.qualityPolicy}</Link>
              <Link to={`/${lang}/about`} className="hover:opacity-80">{t.footer.aboutUs}</Link>
            </div>
            <div className="flex gap-2 mt-4">
              {langs.map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`text-xs px-2 py-1 rounded transition-colors ${
                    lang === l ? "bg-primary-foreground text-primary font-bold" : "hover:bg-primary-foreground/10"
                  }`}
                >
                  {langLabel[l]}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-6 text-center text-xs opacity-70">
          {t.footer.copyright}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
