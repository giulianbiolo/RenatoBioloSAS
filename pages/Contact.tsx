import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from 'react-i18next';
import { MapPin, Phone, Mail, MessageSquare } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input, Textarea, Label } from '../components/ui/Input';
import { Card, CardContent } from '../components/ui/Card';
import { cn } from '../lib/utils';


export const Contact: React.FC = () => {
  const { t } = useTranslation();
  const contactSchema = z.object({
    name: z.string().min(2, { message: t('contact.form.validation.name') }),
    phone: z.string().min(10, { message: t('contact.form.validation.phone') }),
    subject: z.string().min(5, { message: t('contact.form.validation.subject') }),
    message: z.string().min(10, { message: t('contact.form.validation.message') }),
  });
  type ContactFormValues = z.infer<typeof contactSchema>;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: ContactFormValues) => {
    const { name, phone, subject, message } = data;
    const body = `${message}\n\n${name},\n${phone}`;
    const mailtoLink = `mailto:biolorenato@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
    reset();
  };

  return (
    <div className="w-full bg-stone-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-stone-900 mb-4">{t('contact.title')}</h1>
          <p className="text-stone-600 text-lg">{t('contact.subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="h-full border-none shadow-md bg-stone-900 text-stone-100">
              <CardContent className="p-8 space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-white mb-6">Renato Biolo S.a.S</h3>
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <MapPin className="h-6 w-6 text-primary shrink-0 mt-1" />
                      <div>
                        <p className="font-medium text-white">{t('contact.info.address')}</p>
                        <p className="text-stone-400 text-sm">Via Milano 5<br />36072 Chiampo (VI)<br /> Italia</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <Phone className="h-6 w-6 text-primary shrink-0" />
                      <div>
                        <p className="font-medium text-white">{t('contact.info.phone')}</p>
                        <p className="text-stone-400 text-sm">+39 335 528 8053</p>
                        <p className="text-stone-400 text-sm flex items-center mt-1">
                           <MessageSquare className="h-3 w-3 mr-1" /> WA: +39 335 528 8053
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <Mail className="h-6 w-6 text-primary shrink-0" />
                      <div>
                         <p className="font-medium text-white">{t('contact.info.email')}</p>
                         <p className="text-stone-400 text-sm">biolorenato@gmail.com</p>
                         <p className="text-stone-400 text-sm mt-1">{t('contact.info.pec')}: renatobiolo@pec.it</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="pt-8 border-t border-stone-800">
                   <p className="text-xs text-stone-500">
                     {t('contact.info.working_days')}<br/>08:00 - 12:30 | 14:00 - 18:00
                   </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="p-6 md:p-8 shadow-md">
              <h3 className="text-2xl font-bold text-stone-800 mb-6">{t('contact.form.title')}</h3>
              
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">{t('contact.form.name')}</Label>
                      <Input 
                        id="name" 
                        placeholder={t('contact.form.placeholders.name')}
                        {...register("name")}
                        className={errors.name ? "border-red-500" : ""}
                      />
                      {errors.name && <p className="text-red-500 text-xs">{errors.name.message}</p>}
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email">{t('contact.form.phone')}</Label>
                      <Input 
                        id="phone"
                        type="tel"
                        placeholder={t('contact.form.placeholders.phone')}
                        {...register("phone")}
                        className={errors.phone ? "border-red-500" : ""}
                      />
                      {errors.phone && <p className="text-red-500 text-xs">{errors.phone.message}</p>}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">{t('contact.form.subject')}</Label>
                    <Input 
                      id="subject" 
                      placeholder={t('contact.form.placeholders.subject')}
                      {...register("subject")}
                      className={errors.subject ? "border-red-500" : ""}
                    />
                    {errors.subject && <p className="text-red-500 text-xs">{errors.subject.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">{t('contact.form.message')}</Label>
                    <Textarea 
                      id="message" 
                      placeholder={t('contact.form.placeholders.message')}
                      className={cn("min-h-[150px]", errors.message ? "border-red-500" : "")}
                      {...register("message")}
                    />
                    {errors.message && <p className="text-red-500 text-xs">{errors.message.message}</p>}
                  </div>

                  <Button type="submit" className="w-full md:w-auto cursor-pointer">
                    {t('contact.form.submit')}
                  </Button>
                </form>
              
            </Card>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
