
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { Briefcase, Users, ArrowRight, GraduationCap, IdCard, BarChart, MapPin, Building, ThumbsUp, Award } from "lucide-react";
import Link from "next/link";
import { JobCard, type Job } from "@/components/job-card";
import { useLanguage } from "@/hooks/use-language";

const featuredJobs: Job[] = [
    { id: 1, title: "Tractor Driver", company: "Sharma Farms", location: "Pune, Maharashtra", type: "Full-time", isVerified: true, salary: "18,000", description: "Experienced tractor driver needed for a large farm. Must have a valid license and knowledge of modern farming equipment.", category: "agriculture" },
    { id: 2, title: "Data Entry Operator", company: "Gramin Suvidha Kendra", location: "Nashik, Maharashtra", type: "Part-time", salary: "8,000", description: "Basic computer knowledge required. Work involves entering data from government forms into our system.", category: "it" },
    { id: 5, title: "Construction Worker", company: "Local Builders", location: "Mumbai, Maharashtra", type: "Contract", description: "General labor needed for a new housing project. Daily wages. Immediate start.", category: "construction" },
    { id: 6, title: "Retail Sales Associate", company: "Kisan Retail Store", location: "Nagpur, Maharashtra", type: "Full-time", isVerified: true, description: "Customer service and sales role in a busy retail environment. Previous experience is a plus.", category: "retail" },
    { id: 4, title: "Primary School Teacher", company: "Sarvodaya School", location: "Aurangabad, Maharashtra", type: "Full-time", isVerified: true, salary: "12,000", description: "Looking for a teacher for classes 1-4. D.Ed or B.Ed preferred.", category: "teaching" },
    { id: 3, title: "Healthcare Assistant", company: "Village Clinic", location: "Satara, Maharashtra", type: "Full-time", isVerified: true, description: "Assist doctors and nurses with daily tasks. A compassionate and caring attitude is a must.", category: "healthcare" }
]

export default function Home() {
  const { t } = useLanguage();

  const keyFeatures = [
    { title: t('home_feature_local_jobs_title'), icon: MapPin, description: t('home_feature_local_jobs_desc') },
    { title: t('home_feature_skill_training_title'), icon: Award, description: t('home_feature_skill_training_desc') },
    { title: t('home_feature_job_analytics_title'), icon: BarChart, description: t('home_feature_job_analytics_desc') },
    { title: t('home_feature_direct_access_title'), icon: Building, description: t('home_feature_direct_access_desc') },
    { title: t('home_feature_digital_id_title'), icon: IdCard, description: t('home_feature_digital_id_desc') },
    { title: t('home_feature_community_title'), icon: ThumbsUp, description: t('home_feature_community_desc')}
  ];

  const platformFeatures = [
    { title: t('nav_jobs'), href: "/jobs", icon: Briefcase, description: t('home_platform_jobs_desc') },
    { title: t('nav_learning'), href: "/learning", icon: GraduationCap, description: t('home_platform_learning_desc') },
    { title: t('nav_skill_credentials'), href: "/skill-credentials", icon: Award, description: t('home_platform_credentials_desc') },
    { title: t('nav_digital_id'), href: "/digital-id", icon: IdCard, description: t('home_platform_digital_id_desc') },
    { title: t('nav_analytics'), href: "/analytics", icon: BarChart, description: t('home_platform_analytics_desc') },
    { title: t('nav_community'), href: "/community", icon: Users, description: t('home_platform_community_desc') },
  ]


  return (
    <div className="flex flex-col min-h-screen bg-background">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-16 md:py-24 lg:py-32 bg-background">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-1 items-center text-center">
              <div className="space-y-6">
                <h1 className="text-4xl font-bold tracking-tighter text-primary sm:text-5xl md:text-6xl font-headline">
                  {t('home_title')}
                </h1>
                <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl">
                  {t('home_subtitle')}
                </p>
                <div className="flex flex-col gap-4 min-[400px]:flex-row justify-center">
                  <Link href="/jobs">
                    <Button size="lg" className="w-full min-[400px]:w-auto">
                      <Briefcase className="mr-2 h-5 w-5" /> {t('home_find_jobs')}
                    </Button>
                  </Link>
                  <Link href="#">
                    <Button size="lg" variant="secondary" className="w-full min-[400px]:w-auto">
                      {t('home_hire_talent')}
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Key Features Section */}
        <section className="w-full py-12 md:py-20 bg-muted/50">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter text-center mb-12 font-headline">{t('home_why_gjc')}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {keyFeatures.map((feature) => (
                <Card key={feature.title} className="text-center flex flex-col items-center p-6 border-0 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all">
                  <div className="p-4 bg-primary/10 rounded-full mb-4">
                      <feature.icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl mb-2">{feature.title}</CardTitle>
                  <CardDescription className="flex-grow">{feature.description}</CardDescription>
                </Card>
              ))}
            </div>
          </div>
        </section>
        
        {/* Explore Platform Section */}
        <section className="w-full py-12 md:py-20 bg-gradient-to-b from-background to-muted/50">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter text-center mb-12 font-headline">{t('home_explore_platform')}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
              {platformFeatures.map((feature) => (
                <Link href={feature.href} key={feature.title} className="h-full">
                    <Card className="group h-full overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col text-left bg-card bg-gradient-to-br from-card to-secondary/20">
                       <CardHeader>
                          <div className="p-3 bg-primary/10 rounded-lg inline-block mb-4">
                              <feature.icon className="h-8 w-8 text-primary" />
                          </div>
                          <CardTitle className="text-xl">{feature.title}</CardTitle>
                       </CardHeader>
                        <CardContent className="flex-grow">
                          <CardDescription>{feature.description}</CardDescription>
                        </CardContent>
                        <CardContent>
                            <div className="flex items-center text-primary font-semibold">
                                <span>{t('home_learn_more')}</span>
                                <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                            </div>
                        </CardContent>
                    </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
        
        {/* Featured Jobs Section */}
        <section className="w-full py-12 md:py-20 bg-muted/50">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col md:flex-row justify-between items-center mb-12">
                <h2 className="text-3xl font-bold tracking-tighter font-headline text-center md:text-left">{t('home_featured_jobs')}</h2>
                <Link href="/jobs" className="hidden md:inline-flex">
                    <Button variant="outline">{t('home_view_all_jobs')} <ArrowRight className="ml-2 h-4 w-4" /></Button>
                </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
             <div className="mt-8 text-center md:hidden">
                <Link href="/jobs">
                    <Button variant="outline">{t('home_view_all_jobs')} <ArrowRight className="ml-2 h-4 w-4" /></Button>
                </Link>
            </div>
          </div>
        </section>

      </main>

      <footer className="bg-primary text-primary-foreground">
        <div className="container py-8 px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="text-center md:text-left">
                  <p className="font-bold text-lg">Gramin Job Connect</p>
                  <p className="text-sm text-primary-foreground/80">{t('home_footer_built_with_love')}</p>
              </div>
              <div className="flex gap-6">
                <Link href="#" className="text-sm hover:underline">{t('home_footer_about')}</Link>
                <Link href="#" className="text-sm hover:underline">{t('home_footer_contact')}</Link>
                <Link href="#" className="text-sm hover:underline">{t('home_footer_faq')}</Link>
                 <Link href="#" className="text-sm hover:underline">{t('home_footer_support')}</Link>
              </div>
          </div>
          <div className="border-t border-primary-foreground/20 mt-6 pt-6 text-center text-sm text-primary-foreground/60">
            {t('home_footer_copyright')}
          </div>
        </div>
      </footer>
    </div>
  );
}
