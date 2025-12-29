
"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/hooks/use-language';
import { useUserStore } from '@/hooks/use-user-store';
import { useRouter } from 'next/navigation';
import Link from 'next/link';


const authSchema = z.object({
  emailOrPhone: z.string().min(3, { message: 'Please enter a valid email or phone number.' }),
});

const otpSchema = z.object({
    otp: z.string().min(4, "Please enter the 4-digit OTP.").max(4),
});


export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [authIdentifier, setAuthIdentifier] = useState('');
  const { toast } = useToast();
  const { t } = useLanguage();
  const { setUser } = useUserStore();
  const router = useRouter();

  const authForm = useForm<z.infer<typeof authSchema>>({
    resolver: zodResolver(authSchema),
    defaultValues: { emailOrPhone: '' },
  });

  const otpForm = useForm<z.infer<typeof otpSchema>>({
    resolver: zodResolver(otpSchema),
    defaultValues: { otp: '' },
  });

  async function onAuthSubmit(values: z.infer<typeof authSchema>) {
    setIsLoading(true);
    console.log('Login/Register attempt:', values);
    // In a real app, you'd call your Firebase auth function here to send OTP.
    setTimeout(() => {
      setIsLoading(false);
      setShowOtpInput(true);
      setAuthIdentifier(values.emailOrPhone);
      toast({
        title: t('login_otp_sent_title'),
        description: t('login_otp_sent_desc_demo'),
      });
    }, 1500);
  }
  
  async function onOtpSubmit(values: z.infer<typeof otpSchema>) {
    setIsLoading(true);
    console.log('OTP verification attempt:', values);
    // In a real app, you'd verify the OTP with Firebase here.
    setTimeout(() => {
      setIsLoading(false);
      if (values.otp === '1111') {
        toast({
          title: t('login_success_title'),
          description: t('login_success_desc'),
        });
        setUser(authIdentifier);
        router.push('/profile');
      } else {
        toast({
            variant: "destructive",
            title: "Error",
            description: "Invalid OTP. Please try again.",
        })
      }
    }, 1500);
  }

  return (
    <div className="container mx-auto flex min-h-[calc(100vh-8rem)] items-center justify-center py-12 px-4">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-headline">{t('login_title')}</CardTitle>
          <CardDescription>{t('login_subtitle')}</CardDescription>
        </CardHeader>
        <CardContent>
           {!showOtpInput ? (
                <Form {...authForm}>
                    <form onSubmit={authForm.handleSubmit(onAuthSubmit)} className="space-y-4 mt-4">
                    <FormField control={authForm.control} name="emailOrPhone" render={({ field }) => (
                        <FormItem>
                            <FormLabel>{t('login_email_phone_label')}</FormLabel>
                            <FormControl><Input placeholder={t('login_email_phone_placeholder')} {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                    <Button type="submit" disabled={isLoading} className="w-full">
                        {isLoading && <Loader2 className="mr-2 animate-spin" />}
                        {t('login_otp_button')}
                    </Button>
                    </form>
                </Form>
            ) : (
                <Form {...otpForm}>
                    <form onSubmit={otpForm.handleSubmit(onOtpSubmit)} className="space-y-4 mt-4">
                    <p className="text-center text-sm text-muted-foreground">
                        {t('login_otp_enter_desc')} <strong>{authIdentifier}</strong>
                    </p>
                    <FormField control={otpForm.control} name="otp" render={({ field }) => (
                        <FormItem>
                            <FormLabel>{t('login_otp_label')}</FormLabel>
                            <FormControl><Input placeholder="••••" {...field} /></FormControl>
                            <FormMessage />
                             <p className="text-xs text-center text-muted-foreground pt-2">{t('login_demo_otp')}</p>
                        </FormItem>
                    )} />
                    <Button type="submit" disabled={isLoading} className="w-full">
                        {isLoading && <Loader2 className="mr-2 animate-spin" />}
                        {t('login_otp_verify_button')}
                    </Button>
                    <Button variant="link" size="sm" onClick={() => setShowOtpInput(false)}>{t('login_back_button')}</Button>
                    </form>
                </Form>
            )}
        </CardContent>
        <CardFooter className="text-sm text-center block">
          New user? <Link href="/signup" className="text-primary font-semibold hover:underline">Register here</Link>
        </CardFooter>
      </Card>
    </div>
  );
}
