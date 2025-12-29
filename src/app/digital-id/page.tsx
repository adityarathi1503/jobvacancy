
"use client";

import { useRef, useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { Mail, MapPin, Phone, QrCode, Share2, Download, Star, User, Linkedin, GraduationCap, Upload, Image as ImageIcon } from "lucide-react";
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { Logo } from '@/components/logo';
import QRCode from "react-qr-code";
import { useLanguage } from '@/hooks/use-language';

const idSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address").optional().or(z.literal('')),
  contact: z.string().min(10, "Contact number is required"),
  address: z.string().min(3, "Address is required"),
  skills: z.string().min(2, "At least one skill is required"),
  qualification: z.string().min(2, "Qualification is required"),
  linkedin: z.string().url("Please enter a valid URL").optional().or(z.literal('')),
  photo: z.any().optional(),
});

type IdFormValues = z.infer<typeof idSchema>;

export default function DigitalIdPage() {
  const { toast } = useToast();
  const { t } = useLanguage();
  const cardRef = useRef<HTMLDivElement>(null);
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);
  const [pageUrl, setPageUrl] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setPageUrl(window.location.href);
    }
  }, []);

  const form = useForm<IdFormValues>({
    resolver: zodResolver(idSchema),
    defaultValues: {
      name: "Your Name",
      email: "your.email@example.com",
      contact: "+91 00000 00000",
      address: "Your City, State",
      skills: "Skill One, Skill Two, Skill Three",
      qualification: "Graduate",
      linkedin: "",
    },
  });

  const watchedData = form.watch();

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePhoto(reader.result as string);
        toast({
            title: "Photo Selected",
            description: "Your photo will be shown on the card.",
        })
      };
      reader.readAsDataURL(file);
    }
  };
  
  const handleShare = async () => {
    try {
        await navigator.clipboard.writeText(pageUrl);
        toast({
            title: "Link Copied!",
            description: "A shareable link to your digital ID has been copied.",
        });
    } catch (err) {
        toast({
            variant: "destructive",
            title: "Error",
            description: "Could not copy the link.",
        });
    }
  };

  const handleDownload = async () => {
    const element = cardRef.current;
    if (!element) return;

    toast({
      title: "Generating PDF...",
      description: "Please wait a moment.",
    });

    try {
      const canvas = await html2canvas(element, { scale: 2 });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [canvas.width / 2, canvas.height / 2]
      });
      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width / 2, canvas.height / 2);
      pdf.save(`${watchedData.name.toLowerCase().replace(/ /g, '-')}-digital-id.pdf`);
      toast({
        title: "Download Started",
        description: "Your digital ID card is being downloaded as a PDF.",
      })
    } catch(error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not download the card.",
      });
    }
  };
  
  const getInitials = (name: string) => (name || '').split(' ').map(n => n[0]).join('').toUpperCase();
  const skillList = watchedData.skills?.split(',').map(s => s.trim()).filter(Boolean) ?? [];

  return (
    <div className="container mx-auto py-8 px-4">
        <header className="mb-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight text-primary font-headline">{t('digital_id_title')}</h1>
            <p className="mt-2 text-lg text-muted-foreground">{t('digital_id_subtitle')}</p>
        </header>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Form Section */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><User /> {t('digital_id_form_title')}</CardTitle>
                    <CardDescription>{t('digital_id_form_desc')}</CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form className="space-y-4">
                            <Card className="p-4 bg-muted/30">
                                <FormLabel>{t('digital_id_photo_label')}</FormLabel>
                                <div className="flex items-center gap-4 mt-2">
                                     <Avatar className="h-16 w-16">
                                        {profilePhoto ? <AvatarImage src={profilePhoto} alt="Profile Photo" /> : null}
                                        <AvatarFallback><ImageIcon /></AvatarFallback>
                                    </Avatar>
                                    <FormField control={form.control} name="photo" render={({ field }) => (
                                        <FormItem className="w-full">
                                            <FormControl>
                                                <Button asChild variant="outline">
                                                    <label htmlFor="photo-upload" className="cursor-pointer w-full">
                                                        <Upload className="mr-2" /> {t('digital_id_upload_button')}
                                                        <Input id="photo-upload" type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
                                                    </label>
                                                </Button>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                </div>
                            </Card>

                             <Separator />

                            <h3 className="font-semibold text-lg">{t('digital_id_personal_info')}</h3>
                            <FormField control={form.control} name="name" render={({ field }) => (
                                <FormItem><FormLabel>{t('digital_id_name_label')}</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                            )} />
                             <FormField control={form.control} name="contact" render={({ field }) => (
                                <FormItem><FormLabel>{t('digital_id_contact_label')}</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                            )} />
                             <FormField control={form.control} name="email" render={({ field }) => (
                                <FormItem><FormLabel>{t('digital_id_email_label')}</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                            )} />
                             <FormField control={form.control} name="address" render={({ field }) => (
                                <FormItem><FormLabel>{t('digital_id_address_label')}</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                            )} />
                             
                             <Separator />

                            <h3 className="font-semibold text-lg">{t('digital_id_professional_info')}</h3>
                             <FormField control={form.control} name="skills" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>{t('digital_id_skills_label')}</FormLabel>
                                    <FormControl><Input placeholder={t('digital_id_skills_placeholder')} {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="qualification" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>{t('digital_id_qualification_label')}</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder={t('digital_id_qualification_placeholder')} />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="10th Pass">10th Pass</SelectItem>
                                        <SelectItem value="12th Pass">12th Pass</SelectItem>
                                        <SelectItem value="ITI">ITI</SelectItem>
                                        <SelectItem value="Diploma">Diploma</SelectItem>
                                        <SelectItem value="Graduate">Graduate</SelectItem>
                                        <SelectItem value="Post Graduate">Post Graduate</SelectItem>
                                    </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                             )} />
                             <FormField control={form.control} name="linkedin" render={({ field }) => (
                                <FormItem><FormLabel>{t('digital_id_linkedin_label')}</FormLabel><FormControl><Input placeholder={t('digital_id_linkedin_placeholder')} {...field} /></FormControl><FormMessage /></FormItem>
                            )} />

                        </form>
                    </Form>
                </CardContent>
            </Card>

            {/* Card Preview Section */}
            <div className="flex flex-col items-center">
                <div ref={cardRef} className="w-full max-w-md">
                    <Card className="w-full shadow-2xl rounded-2xl overflow-hidden border-2 border-primary/20 bg-gradient-to-br from-card to-muted/20">
                        <CardHeader className="p-6 bg-primary/5">
                            <div className="flex items-center space-x-4">
                                <Avatar className="h-20 w-20 border-4 border-primary/50">
                                     {profilePhoto ? <AvatarImage src={profilePhoto} alt={watchedData.name} /> : null}
                                    <AvatarFallback className="text-3xl bg-background">{getInitials(watchedData.name)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <h2 className="text-2xl font-bold text-primary font-headline">{watchedData.name}</h2>
                                    <p className="text-sm text-muted-foreground">{t('digital_id_candidate_profile')}</p>
                                </div>
                            </div>
                        </CardHeader>

                        <CardContent className="p-6 space-y-4">
                            <div className="space-y-3 text-sm">
                                <div className="flex items-center"><Phone className="h-4 w-4 mr-3 shrink-0 text-primary" /><span>{watchedData.contact}</span></div>
                                {watchedData.email && <div className="flex items-center"><Mail className="h-4 w-4 mr-3 shrink-0 text-primary" /><span>{watchedData.email}</span></div>}
                                <div className="flex items-center"><MapPin className="h-4 w-4 mr-3 shrink-0 text-primary" /><span>{watchedData.address}</span></div>
                                {watchedData.linkedin && <div className="flex items-center"><Linkedin className="h-4 w-4 mr-3 shrink-0 text-primary" /><span>{watchedData.linkedin}</span></div>}
                            </div>

                            <Separator />
                            
                            <div>
                                <h3 className="text-sm font-semibold mb-3 flex items-center"><GraduationCap className="h-4 w-4 mr-2 text-primary" /> {t('digital_id_qualification_title')}</h3>
                                <p className="text-sm">{watchedData.qualification}</p>
                            </div>

                            <Separator />

                            <div>
                                <h3 className="text-sm font-semibold mb-3 flex items-center"><Star className="h-4 w-4 mr-2 text-yellow-500" /> {t('digital_id_skills_title')}</h3>
                                <div className="flex flex-wrap gap-2">
                                    {skillList.length > 0 && skillList[0] !== "" ? skillList.map((skill) => (
                                        <Badge key={skill} variant="secondary" className="text-sm">{skill}</Badge>
                                    )) : <p className="text-xs text-muted-foreground">{t('digital_id_skills_placeholder_card')}</p>}
                                </div>
                            </div>
                            
                            <Separator />
                            
                            <div className="flex justify-between items-center pt-2">
                                <div>
                                    <h4 className="text-xs font-semibold text-muted-foreground">{t('digital_id_qr_title')}</h4>
                                    <p className="text-xs text-muted-foreground">{t('digital_id_qr_subtitle')}</p>
                                </div>
                                <div className="w-16 h-16 p-1 bg-white rounded-md">
                                    {pageUrl && <QRCode value={pageUrl} size={64} level="L" />}
                                </div>
                            </div>
                        </CardContent>

                        <CardFooter className="p-4 bg-primary/5 flex items-center justify-center">
                           <Logo className="h-6 w-6"/>
                           <p className="ml-2 text-sm font-semibold text-primary/80">Gramin Job Connect</p>
                        </CardFooter>
                    </Card>
                </div>

                <div className="mt-8 flex justify-center gap-4">
                    <Button onClick={handleShare}>
                        <Share2 className="mr-2" /> {t('digital_id_share_button')}
                    </Button>
                    <Button variant="outline" onClick={handleDownload}>
                        <Download className="mr-2" /> {t('digital_id_download_button')}
                    </Button>
                </div>
            </div>
        </div>
    </div>
  );
}
