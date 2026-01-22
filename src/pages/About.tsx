import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import { AnimatedSection } from "../components/AnimatedSection";
import { getAbout, getBlocks, pickLang } from "../api/endpoints";
import { mediaUrl } from "../api/http";
import { useLang } from "../app/lang";
import { Award, Users, Heart, Shield, Target, TrendingUp, Star } from "lucide-react";

type TimelineItem = { year: string; event: string };
type CertItem = { title: string; description: string };

export function About() {
  const lang = useLang();

  const [about, setAbout] = useState<any>(null);

  const [timeline, setTimeline] = useState<TimelineItem[]>([]);
  const [timelineLoading, setTimelineLoading] = useState<boolean>(true);

  const [certs, setCerts] = useState<CertItem[]>([]);
  const [certsLoading, setCertsLoading] = useState<boolean>(true);

  // About main text/image
  useEffect(() => {
    getAbout()
      .then((d) => setAbout(d))
      .catch(() => setAbout(null));
  }, []);

  // Blocks (timeline + cert)
  useEffect(() => {
    setTimelineLoading(true);
    setCertsLoading(true);

    getBlocks({ page_key: "about" })
      .then((blocks) => {
        // TIMELINE
        const timelineItems = blocks
          .filter((b: any) => String(b.key || "").startsWith("timeline."))
          .sort((a: any, b: any) => (a.order ?? 0) - (b.order ?? 0))
          .map((b: any) => ({
            year: pickLang(b, "title", lang) || String(b.key).replace("timeline.", ""),
            event: pickLang(b, "text", lang),
          }))
          .filter((x: any) => x.year && x.event);

        setTimeline(timelineItems);

        // CERTIFICATIONS
        const certItems = blocks
          .filter((b: any) => String(b.key || "").startsWith("cert."))
          .sort((a: any, b: any) => (a.order ?? 0) - (b.order ?? 0))
          .map((b: any) => ({
            title: pickLang(b, "title", lang),
            description: pickLang(b, "text", lang),
          }))
          .filter((x: any) => x.title && x.description);

        setCerts(certItems);
      })
      .catch(() => {
        setTimeline([]);
        setCerts([]);
      })
      .finally(() => {
        setTimelineLoading(false);
        setCertsLoading(false);
      });
  }, [lang]);

  const aboutTitle = useMemo(() => (about ? pickLang(about, "title", lang) : ""), [about, lang]);
  const aboutText = useMemo(() => (about ? pickLang(about, "text", lang) : ""), [about, lang]);
  const aboutImage = useMemo(() => (about?.image ? mediaUrl(about.image) : ""), [about]);

  const heroTitle = lang === "ru" ? "О нас" : "Biz haqimizda";
  const heroSubtitle =
    lang === "ru"
      ? "NUMA Diagnostics — современный диагностический центр. Мы помогаем получать точные результаты и заботимся о вашем здоровье."
      : "NUMA Diagnostics — zamonaviy diagnostika markazi. Biz aniq natijalar va sog‘lig‘ingiz haqida g‘amxo‘rlik qilamiz.";

  const missionTitle = lang === "ru" ? "Наша цель" : "Bizning maqsadimiz";
  const missionText =
    lang === "ru"
      ? "Предоставлять диагностику мирового уровня с использованием современных технологий, опытных специалистов и внимательного подхода к каждому пациенту."
      : "Ilg‘or texnologiyalar, tajribali mutaxassislar va bemorga yo‘naltirilgan yondashuv orqali jahon darajasidagi diagnostika xizmatlarini taqdim etish.";

  const visionTitle = lang === "ru" ? "Наше видение" : "Bizning tasavvurimiz";
  const visionText =
    lang === "ru"
      ? "Стать ведущим диагностическим центром, признанным за инновации, точность и заботу о пациентах."
      : "Innovatsiya, aniqlik va mehr-shafqatli yordam bilan tan olingan yetakchi diagnostika markazi bo‘lish.";

  const valuesTitle = lang === "ru" ? "Наши ценности" : "Bizning asosiy qadriyatlarimiz";
  const valuesSubtitle =
    lang === "ru"
      ? "Принципы, которыми мы руководствуемся каждый день"
      : "Biz qilayotgan barcha ishlarga rahbarlik qiladigan tamoyillar";

  const journeyTitle = lang === "ru" ? "Наш путь" : "Bizning sayohatimiz";
  const journeySubtitle =
    lang === "ru"
      ? "Ключевые этапы, которые сформировали нашу историю"
      : "Bizning hikoyamizni shakllantirgan muhim bosqichlar";

  const certTitle = lang === "ru" ? "Сертификаты и аккредитации" : "Sertifikatlar va akkreditatsiyalar";
  const certSubtitle =
    lang === "ru" ? "Признание качества и стандартов" : "Sifat va mukammallik uchun tan olingan";

  const values = [
    {
      icon: Shield,
      title: lang === "ru" ? "Точность" : "Aniqlik",
      description:
        lang === "ru"
          ? "Высокая точность и надежность каждого исследования"
          : "Biz o‘tkazadigan har bir tekshiruvda aniqlik va ishonchlilik",
    },
    {
      icon: Heart,
      title: lang === "ru" ? "Забота" : "G‘amxo‘rlik",
      description:
        lang === "ru"
          ? "Внимательное и уважительное отношение к пациентам"
          : "Bemorlarimizga hurmat va mehr bilan g‘amxo‘rlik qilish",
    },
    {
      icon: Award,
      title: lang === "ru" ? "Кachество" : "Mukammallik",
      description:
        lang === "ru" ? "Соблюдаем высокие стандарты качества" : "Eng yuqori sifat standartlariga sodiq",
    },
    {
      icon: Users,
      title: lang === "ru" ? "Честность" : "Halollik",
      description:
        lang === "ru"
          ? "Прозрачность и этичность во всех процессах"
          : "Barcha amaliyotlarimizda halol, shaffof va axloqiy yondashuv",
    },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-cyan-50 via-white to-teal-50 pt-32 pb-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl mb-6">{heroTitle}</h1>
            <p className="text-xl text-gray-600 leading-relaxed">{heroSubtitle}</p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <AnimatedSection className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              <h2 className="text-4xl mb-6">{aboutTitle || (lang === "ru" ? "О клинике" : "Klinika haqida")}</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                {aboutText ? (
                  <p className="whitespace-pre-line">{aboutText}</p>
                ) : (
                  <p>
                    {lang === "ru"
                      ? "Добавьте текст в админке: About (title_ru/text_ru)."
                      : "Admin panelda About bo‘limiga title_uz/text_uz ni kiriting."}
                  </p>
                )}
              </div>
            </div>

            <div className="bg-gradient-to-br from-cyan-100 to-teal-100 rounded-3xl h-96 flex items-center justify-center shadow-xl overflow-hidden">
              {aboutImage ? (
                <img src={aboutImage} alt={aboutTitle || "About"} className="w-full h-full object-cover" />
              ) : (
                <Heart className="w-48 h-48 text-cyan-300" strokeWidth={1} />
              )}
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Mission & Vision */}
      <AnimatedSection className="py-20 bg-gradient-to-br from-gray-50 to-cyan-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-teal-500 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">{missionTitle}</h3>
              <p className="text-gray-600 leading-relaxed">{missionText}</p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-2xl flex items-center justify-center mb-6">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">{visionTitle}</h3>
              <p className="text-gray-600 leading-relaxed">{visionText}</p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Values */}
      <AnimatedSection className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4">{valuesTitle}</h2>
            <p className="text-xl text-gray-600">{valuesSubtitle}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={`${value.title}-${index}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-cyan-100 to-teal-100 rounded-2xl mb-4">
                  <value.icon className="w-8 h-8 text-cyan-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Timeline */}
      <AnimatedSection className="py-20 bg-gradient-to-br from-cyan-600 to-teal-600 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4">{journeyTitle}</h2>
            <p className="text-xl text-cyan-100">{journeySubtitle}</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-white/20 hidden md:block" />

              {timelineLoading ? (
                <div className="text-center text-white/80 py-10">
                  {lang === "ru" ? "Загрузка..." : "Yuklanmoqda..."}
                </div>
              ) : timeline.length === 0 ? (
                <div className="text-center text-white/80 py-10">
                  {lang === "ru"
                    ? "Таймлайн пока пуст. Добавьте блоки в админке (page_key=about, key=timeline.XXXX)."
                    : "Timeline hali bo‘sh. Admin panelda block qo‘shing (page_key=about, key=timeline.YIL)."}
                </div>
              ) : (
                <div className="space-y-12">
                  {timeline.map((item, index) => (
                    <motion.div
                      key={`${item.year}-${index}`}
                      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className={`flex items-center gap-8 ${
                        index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                      }`}
                    >
                      <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                          <div className="text-2xl font-bold mb-2">{item.year}</div>
                          <div className="text-cyan-100">{item.event}</div>
                        </div>
                      </div>

                      <div className="w-4 h-4 bg-white rounded-full flex-shrink-0 hidden md:block" />
                      <div className="flex-1 hidden md:block" />
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Certifications */}
      <AnimatedSection className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4">{certTitle}</h2>
            <p className="text-xl text-gray-600">{certSubtitle}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {certsLoading ? (
              <div className="col-span-full text-center text-gray-500 py-10">
                {lang === "ru" ? "Загрузка..." : "Yuklanmoqda..."}
              </div>
            ) : certs.length === 0 ? (
              <div className="col-span-full text-center text-gray-500 py-10">
                {lang === "ru"
                  ? "Сертификаты пока не добавлены. Добавьте blocks с key: cert.1, cert.2..."
                  : "Sertifikatlar hali qo‘shilmagan. Admin’da key: cert.1, cert.2... qo‘shing."}
              </div>
            ) : (
              certs.map((cert, index) => (
                <motion.div
                  key={`${cert.title}-${index}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-br from-gray-50 to-cyan-50 rounded-2xl p-8 text-center shadow-lg"
                >
                  <Star className="w-12 h-12 text-cyan-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">{cert.title}</h3>
                  <p className="text-gray-600">{cert.description}</p>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
