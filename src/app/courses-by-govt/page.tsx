
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BookOpen, GraduationCap, LucideIcon, Globe, Cpu } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/hooks/use-language";

type LearningModule = {
  title: string;
  description: string;
  category: string;
  icon: LucideIcon;
  url: string;
};

const learningPlatforms: LearningModule[] = [
  {
    title: "SWAYAM",
    description: "National platform for online courses covering school to post-graduation levels, from various national institutions.",
    category: "Platform",
    icon: Globe,
    url: "https://swayam.gov.in/"
  },
  {
    title: "NPTEL",
    description: "Courses on engineering, science, and humanities from IITs and IISc. Great for technical skills.",
    category: "Platform",
    icon: GraduationCap,
    url: "https://nptel.ac.in/"
  },
  {
    title: "Skill India Digital",
    description: "The new hub from NSDC offering numerous skill-based courses, replacing the old eSkill India portal.",
    category: "Platform",
    icon: Globe,
    url: "https://skillindiadigital.gov.in/"
  },
  {
    title: "DIKSHA",
    description: "National platform for school education with resources for teachers and students (NCERT).",
    category: "Platform",
    icon: BookOpen,
    url: "https://diksha.gov.in/"
  },
  {
    title: "FutureSkills Prime",
    description: "A MeitY-NASSCOM initiative offering courses in emerging technologies like AI, Cloud, and Cybersecurity.",
    category: "Platform",
    icon: Cpu,
    url: "https://futureskillsprime.in/"
  },
  {
    title: "NIOS",
    description: "The National Institute of Open Schooling offers vocational and academic courses at the school level.",
    category: "Platform",
    icon: GraduationCap,
    url: "https://www.nios.ac.in/"
  },
  {
    title: "AICTE Free E-Learning",
    description: "AICTE's initiative providing free courses from various ed-tech companies for students.",
    category: "Platform",
    icon: Globe,
    url: "https://free.aicte-india.org/"
  },
  {
    title: "NIELIT",
    description: "Courses in IT, digital literacy, AI/ML, and cybersecurity from a recognized government body.",
    category: "Platform",
    icon: Cpu,
    url: "https://www.nielit.gov.in/content/online-courses"
  },
  {
    title: "e-PG Pathshala",
    description: "Free e-learning content and resources for postgraduate students, managed by UGC.",
    category: "Platform",
    icon: BookOpen,
    url: "https://epgp.inflibnet.ac.in/"
  }
];


const LearningModuleCard = ({ module }: { module: LearningModule }) => (
  <Link href={module.url} target="_blank" rel="noopener noreferrer" className="block h-full">
    <Card
      className="group overflow-hidden h-full flex flex-col hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
    >
      <CardContent className="p-4 flex-grow flex flex-col">
        <div className="flex items-start gap-4 mb-2">
          <div className="bg-primary/10 p-2 rounded-lg">
            <module.icon className="h-8 w-8 text-accent shrink-0" />
          </div>
          <div className="flex-grow">
            <CardTitle className="text-lg font-headline leading-tight">{module.title}</CardTitle>
            <p className="text-xs font-bold uppercase text-primary mt-1">{module.category}</p>
          </div>
        </div>
        <CardDescription className="text-sm mt-2">{module.description}</CardDescription>
      </CardContent>
    </Card>
  </Link>
);

export default function CoursesByGovtPage() {
  const { t } = useLanguage();

  return (
    <div className="container mx-auto py-8 px-4">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-primary font-headline">{t('nav_courses_by_govt')}</h1>
        <p className="mt-2 text-lg text-muted-foreground">{t('govt_courses_subtitle')}</p>
      </header>
      
      <section>
        <h2 className="text-2xl font-bold tracking-tighter text-center mb-8 font-headline">Major Learning Platforms</h2>
        <div className="grid grid-cols-1 gap-6 max-w-4xl mx-auto">
            {learningPlatforms.map((platform) => (
                <LearningModuleCard key={platform.title} module={platform} />
            ))}
        </div>
      </section>
    </div>
  );
}
