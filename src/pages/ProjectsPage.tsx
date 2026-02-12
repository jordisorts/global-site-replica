import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent } from "@/components/ui/card";
import projectsData from "@/data/projects.json";

const ProjectsPage = () => {
  const { lang, t } = useLanguage();

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-8">{t.projects.title}</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {projectsData.map((project) => (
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
    </div>
  );
};

export default ProjectsPage;
