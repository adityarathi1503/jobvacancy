"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { buildResume } from "@/ai/flows/resume-builder";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, FileText, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/hooks/use-language";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  contactInformation: z.string().min(10, "Contact information is required"),
  objective: z.string().optional(),
  skills: z.string().min(2, "Please list at least one skill"),
  experience: z.string().min(10, "Please describe your experience"),
  education: z.string().min(5, "Please describe your education"),
});

type FormValues = z.infer<typeof formSchema>;

export default function ResumeBuilderPage() {
  const [generatedResume, setGeneratedResume] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const { t } = useLanguage();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      contactInformation: "",
      objective: "",
      skills: "",
      experience: "",
      education: "",
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setGeneratedResume("");
    try {
      const result = await buildResume(values);
      // In a real app, this would be a PDF. Here we display the text content.
      setGeneratedResume(result.resumeContent); 
      toast({
        title: "Resume Generated!",
        description: "Your resume has been created successfully.",
      });
    } catch (error) {
      console.error("Error building resume:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate resume. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-primary font-headline">{t('resume_builder_title')}</h1>
        <p className="mt-2 text-lg text-muted-foreground">{t('resume_builder_subtitle')}</p>
      </header>
      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>{t('resume_builder_form_title')}</CardTitle>
            <CardDescription>{t('resume_builder_form_desc')}</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField control={form.control} name="name" render={({ field }) => (
                  <FormItem><FormLabel>{t('resume_builder_name_label')}</FormLabel><FormControl><Input placeholder={t('resume_builder_name_placeholder')} {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="contactInformation" render={({ field }) => (
                  <FormItem><FormLabel>{t('resume_builder_contact_label')}</FormLabel><FormControl><Input placeholder={t('resume_builder_contact_placeholder')} {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="objective" render={({ field }) => (
                  <FormItem><FormLabel>{t('resume_builder_objective_label')}</FormLabel><FormControl><Textarea placeholder={t('resume_builder_objective_placeholder')} {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="skills" render={({ field }) => (
                  <FormItem><FormLabel>{t('resume_builder_skills_label')}</FormLabel><FormControl><Textarea placeholder={t('resume_builder_skills_placeholder')} {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="experience" render={({ field }) => (
                  <FormItem><FormLabel>{t('resume_builder_experience_label')}</FormLabel><FormControl><Textarea placeholder={t('resume_builder_experience_placeholder')} {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                 <FormField control={form.control} name="education" render={({ field }) => (
                  <FormItem><FormLabel>{t('resume_builder_education_label')}</FormLabel><FormControl><Textarea placeholder={t('resume_builder_education_placeholder')} {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> {t('resume_builder_loading_button')}</> : <><FileText className="mr-2 h-4 w-4" /> {t('resume_builder_generate_button')}</>}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>{t('resume_builder_result_title')}</CardTitle>
            <CardDescription>{t('resume_builder_result_desc')}</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow">
             {isLoading && (
              <div className="flex flex-col items-center justify-center h-full space-y-4">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p className="text-muted-foreground">{t('resume_builder_loading_text')}</p>
              </div>
            )}
            {generatedResume ? (
              <div className="relative h-full">
                <pre className="whitespace-pre-wrap font-sans text-sm bg-muted p-4 rounded-md h-full overflow-auto border">
                  {generatedResume}
                </pre>
                 <Button className="absolute top-2 right-2" size="sm" variant="outline">
                   <Download className="mr-2 h-4 w-4" /> {t('resume_builder_download_button')}
                 </Button>
              </div>
            ) : (
              !isLoading && <div className="flex items-center justify-center h-full text-center text-muted-foreground"><p>{t('resume_builder_placeholder')}</p></div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
