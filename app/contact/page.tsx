'use client';

import React, { useState } from 'react';
import { Mail, Github, Linkedin, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import MediumIcon from '@/components/icons/MediumIcon';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) {
      tempErrors.name = 'Lütfen adınızı girin.';
    }
    if (!formData.email.trim()) {
      tempErrors.email = 'Lütfen e-posta adresinizi girin.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Geçerli bir e-posta adresi girin.';
    }
    if (!formData.message.trim()) {
      tempErrors.message = 'Lütfen bir mesaj yazın.';
    } else if (formData.message.trim().length < 10) {
      tempErrors.message = 'Mesajınız en az 10 karakter olmalıdır.';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error dynamically when user starts typing
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate API request (XSS & validation simulation)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-16 sm:px-6 lg:px-8 space-y-12">
      {/* Page Header */}
      <div className="space-y-4">
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
          İletişim
        </h1>
        <p className="text-lg text-zinc-500 dark:text-zinc-400 font-medium max-w-2xl leading-relaxed">
          Benimle iletişime geçmek, projeler hakkında soru sormak veya iş birlikleri için aşağıdaki formu kullanabilirsiniz.
        </p>
        <div className="h-1 w-16 bg-indigo-600 rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-10 items-start">
        {/* Left Column: Socials / Info */}
        <div className="md:col-span-2 space-y-6">
          <div className="p-6 rounded-2xl border border-zinc-200/60 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-900/20 space-y-6">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
              İletişim Bilgileri
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Formu doldurarak ya da doğrudan aşağıdaki kanallar üzerinden benimle iletişime geçebilirsiniz. En kısa sürede dönüş yapmaya çalışacağım.
            </p>

            <div className="space-y-4">
              {/* Email */}
              <div className="flex items-center gap-3.5 text-zinc-600 dark:text-zinc-300">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                  <Mail className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider block">
                    E-posta
                  </span>
                  <a
                    href="mailto:eminehatundincer64@icloud.com"
                    className="text-sm font-semibold hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                  >
                    eminehatundincer64@icloud.com
                  </a>
                </div>
              </div>

              {/* GitHub */}
              <div className="flex items-center gap-3.5 text-zinc-600 dark:text-zinc-300">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                  <Github className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider block">
                    GitHub
                  </span>
                  <a
                    href="https://github.com/eminehatundincer"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                  >
                    github.com/eminehatundincer
                  </a>
                </div>
              </div>

              {/* LinkedIn */}
              <div className="flex items-center gap-3.5 text-zinc-600 dark:text-zinc-300">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                  <Linkedin className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider block">
                    LinkedIn
                  </span>
                  <a
                    href="https://linkedin.com/in/emine-hatun-din%C3%A7er-841a7922a"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                  >
                    linkedin.com/in/emine-hatun-din%C3%A7er-841a7922a
                  </a>
                </div>
              </div>

              {/* Medium */}
              <div className="flex items-center gap-3.5 text-zinc-600 dark:text-zinc-300">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                  <MediumIcon className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider block">
                    Medium
                  </span>
                  <a
                    href="https://medium.com/@eminehatundincer6464"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                  >
                    medium.com/@eminehatundincer6464
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="md:col-span-3">
          {isSubmitted ? (
            <div className="p-8 text-center rounded-2xl border border-emerald-500/20 bg-emerald-500/5 space-y-4">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-6 h-6 animate-bounce" />
              </div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
                Mesajınız Alındı!
              </h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto leading-relaxed">
                İletişim talebiniz başarıyla iletildi. En kısa süre içerisinde e-posta adresiniz üzerinden sizinle iletişime geçeceğim.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="mt-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                Yeni bir mesaj gönder
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Ad Soyad */}
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-bold text-zinc-600 dark:text-zinc-400 uppercase tracking-wider block">
                    Ad Soyad
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 text-sm rounded-xl border bg-white dark:bg-zinc-900 text-zinc-950 dark:text-zinc-50 focus:outline-none focus:ring-2 transition-all ${
                      errors.name
                        ? 'border-rose-500 focus:ring-rose-500/20'
                        : 'border-zinc-200 dark:border-zinc-800 focus:ring-indigo-500/50 dark:focus:ring-indigo-400/30'
                    }`}
                    placeholder="Adınızı ve soyadınızı girin"
                  />
                  {errors.name && (
                    <p className="text-xs text-rose-500 flex items-center gap-1 mt-1 font-medium">
                      <AlertCircle className="w-3 h-3" />
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* E-posta */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-bold text-zinc-600 dark:text-zinc-400 uppercase tracking-wider block">
                    E-posta
                  </label>
                  <input
                    type="text"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 text-sm rounded-xl border bg-white dark:bg-zinc-900 text-zinc-950 dark:text-zinc-50 focus:outline-none focus:ring-2 transition-all ${
                      errors.email
                        ? 'border-rose-500 focus:ring-rose-500/20'
                        : 'border-zinc-200 dark:border-zinc-800 focus:ring-indigo-500/50 dark:focus:ring-indigo-400/30'
                    }`}
                    placeholder="E-posta adresinizi girin"
                  />
                  {errors.email && (
                    <p className="text-xs text-rose-500 flex items-center gap-1 mt-1 font-medium">
                      <AlertCircle className="w-3 h-3" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Konu */}
              <div className="space-y-2">
                <label htmlFor="subject" className="text-xs font-bold text-zinc-600 dark:text-zinc-400 uppercase tracking-wider block">
                  Konu (İsteğe Bağlı)
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-950 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 dark:focus:ring-indigo-400/30 transition-all"
                  placeholder="Mesajınızın konusunu yazın"
                />
              </div>

              {/* Mesaj */}
              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-bold text-zinc-600 dark:text-zinc-400 uppercase tracking-wider block">
                  Mesajınız
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 text-sm rounded-xl border bg-white dark:bg-zinc-900 text-zinc-950 dark:text-zinc-50 focus:outline-none focus:ring-2 transition-all resize-none ${
                    errors.message
                      ? 'border-rose-500 focus:ring-rose-500/20'
                      : 'border-zinc-200 dark:border-zinc-800 focus:ring-indigo-500/50 dark:focus:ring-indigo-400/30'
                  }`}
                  placeholder="Mesajınızı bu alana yazın..."
                />
                {errors.message && (
                  <p className="text-xs text-rose-500 flex items-center gap-1 mt-1 font-medium">
                    <AlertCircle className="w-3 h-3" />
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Gönder butonu */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-semibold px-6 py-3.5 transition-colors shadow-sm text-sm"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Gönderiliyor...
                  </>
                ) : (
                  <>
                    Gönder
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
