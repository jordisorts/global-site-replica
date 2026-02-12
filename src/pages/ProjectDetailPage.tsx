import { useParams, Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import projectsData from "@/data/projects.json";
import {
  Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

const ProjectDetailPage = () => {
  const { lang, t } = useLanguage();
  const { slug } = useParams();
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    return <div className="py-20 text-center"><h1 className="text-2xl font-bold">Project not found</h1></div>;
  }

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <Breadcrumb className="mb-8">
          <BreadcrumbList>
            <BreadcrumbItem><BreadcrumbLink asChild><Link to={`/${lang}`}>{t.breadcrumb.home}</Link></BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbLink asChild><Link to={`/${lang}/projects`}>{t.projects.title}</Link></BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbPage>{project.name[lang as keyof typeof project.name]}</BreadcrumbPage></BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <h1 className="text-3xl font-bold text-foreground mb-6">{project.name[lang as keyof typeof project.name]}</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
            <img src="/placeholder.svg" alt="" className="w-24 h-24 opacity-30" />
          </div>
          <div>
            <p className="text-muted-foreground leading-relaxed">{project.description[lang as keyof typeof project.description]}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="aspect-video bg-muted rounded flex items-center justify-center">
              <img src="/placeholder.svg" alt="" className="w-10 h-10 opacity-20" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailPage;
