import { motion } from "motion/react";
import { useParams, Link } from "react-router-dom";
import { AnimatedSection } from "../components/AnimatedSection";
import { useEffect, useMemo, useState } from "react";
import { getDoctors, pickLang } from "../api/endpoints";
import { mediaUrl } from "../api/http";
import { useLang, withLang } from "../app/lang";
import { Award, GraduationCap, Users, ArrowLeft, Calendar, CheckCircle, Star } from "lucide-react";

function toList(v: any): string[] {
  if (!v) return [];
  if (Array.isArray(v)) return v.filter(Boolean).map(String);
  if (typeof v === "string") {
    return v
      .split(/\r?\n|,/g)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

export function DoctorDetail() {
  const { id } = useParams();
  const lang = useLang();

  const [doctors, setDoctors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getDoctors()
      .then((d) => setDoctors(Array.isArray(d) ? d : []))
      .catch(() => setDoctors([]))
      .finally(() => setLoading(false));
  }, []);

  const doctor = useMemo(() => {
    const found = doctors.find((d) => String(d.id) === String(id));
    return found || null;
  }, [doctors, id]);

  const fullName = doctor ? (doctor.full_name ?? doctor.name ?? "") : "";
  const specialty = doctor ? pickLang(doctor, "specialty", lang) : "";
  const bio = doctor ? pickLang(doctor, "bio", lang) : "";
  const img = doctor?.image ? mediaUrl(doctor.image) : "";

  // ✅ yangi backend fieldlar
  const education = doctor ? pickLang(doctor, "education", lang) : "";
  const experienceYears = doctor?.experience_years ?? null;
  const publications = doctor?.publications ?? null;

  const certList = toList(doctor?.certifications);
  const expList = toList(doctor?.expertise);
  const awardList = toList(doctor?.awards);
  const langList = toList(doctor?.languages);

  const t = {
    back: lang === "ru" ? "Назад к врачам" : "Shifokorlarga qaytish",
    book: lang === "ru" ? "Записаться" : "Qabulga yozilish",
    about: lang === "ru" ? "О враче" : "Shifokor haqida",
    education: lang === "ru" ? "Образование" : "Ta'lim",
    certs: lang === "ru" ? "Сертификаты" : "Sertifikatlar",
    expertise: lang === "ru" ? "Yo‘nalishlar" : "Mutaxassisligi",
    awards: lang === "ru" ? "Mukofotlar" : "Mukofotlar",
    languages: lang === "ru" ? "Tillar" : "Tillar",
    experience: lang === "ru" ? "Стаж (yil)" : "Tajriba (yil)",
    pubs: lang === "ru" ? "Публикации" : "Maqolalar",
    ctaTitle: lang === "ru" ? "Запишитесь на прием" : "Qabulga yoziling",
    ctaText:
      lang === "ru"
        ? `Запишитесь на консультацию к ${fullName || "специалисту"} для качественной диагностики.`
        : `${fullName || "mutaxassis"} bilan uchrashuvga yoziling va aniq diagnostika oling.`,
    bookNow: lang === "ru" ? "Записаться сейчас" : "Hozir yozilish",
    empty: lang === "ru" ? "Врач не найден" : "Shifokor topilmadi",
    loading: lang === "ru" ? "Загрузка..." : "Yuklanmoqda...",
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 pt-32 pb-20 text-center text-gray-600">
        {t.loading}
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="container mx-auto px-4 pt-32 pb-20 text-center">
        <div className="text-2xl font-semibold mb-4">{t.empty}</div>
        <Link
          to={withLang("/doctors", lang)}
          className="inline-flex items-center gap-2 text-cyan-600 hover:text-cyan-700"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.back}
        </Link>
      </div>
    );
  }

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-cyan-50 via-white to-teal-50 pt-32 pb-20">
        <div className="container mx-auto px-4">
          <Link
            to={withLang("/doctors", lang)}
            className="inline-flex items-center gap-2 text-cyan-600 hover:text-cyan-700 mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {t.back}
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left */}
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <div className="bg-white rounded-3xl overflow-hidden shadow-2xl">
                <div className="relative overflow-hidden bg-gradient-to-br from-cyan-100 to-teal-100 aspect-square">
                  <div className="absolute inset-0 flex items-center justify-center">
                    {img ? (
                      <img src={img} alt={fullName} className="w-full h-full object-cover" />
                    ) : (
                      <Users className="w-64 h-64 text-cyan-300" strokeWidth={1} />
                    )}
                  </div>
                </div>

                <div className="p-8">
                  <h1 className="text-4xl mb-2">{fullName}</h1>
                  <p className="text-xl text-cyan-600 mb-6">{specialty}</p>

                  <div className="flex gap-4 mb-6">
                    <Link
    to={withLang("/contact", lang)}
    className="flex-1 px-6 py-3 bg-gradient-to-r from-cyan-600 to-teal-600 text-white rounded-xl hover:from-cyan-700 hover:to-teal-700 transition-all duration-200 text-center flex items-center justify-center gap-2"
  >
    <Calendar className="w-5 h-5" />
    {t.book}
  </Link>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 rounded-xl p-4">
                      <div className="text-2xl font-bold text-cyan-600 mb-1">
                        {experienceYears ?? "—"}
                      </div>
                      <div className="text-sm text-gray-600">{t.experience}</div>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4">
                      <div className="text-2xl font-bold text-cyan-600 mb-1">
                        {publications != null ? `${publications}+` : "—"}
                      </div>
                      <div className="text-sm text-gray-600">{t.pubs}</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-8"
            >
              {/* About */}
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h2 className="text-2xl font-semibold mb-4">{t.about}</h2>
                <p className="text-gray-600 leading-relaxed whitespace-pre-line">{bio || "—"}</p>
              </div>

              {/* Education */}
              {education ? (
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <div className="flex items-center gap-3 mb-4">
                    <GraduationCap className="w-6 h-6 text-cyan-600" />
                    <h2 className="text-2xl font-semibold">{t.education}</h2>
                  </div>
                  <p className="text-gray-700 whitespace-pre-line">{education}</p>
                </div>
              ) : null}

              {/* Certifications */}
              {certList.length > 0 ? (
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <div className="flex items-center gap-3 mb-4">
                    <Award className="w-6 h-6 text-cyan-600" />
                    <h2 className="text-2xl font-semibold">{t.certs}</h2>
                  </div>
                  <ul className="space-y-2">
                    {certList.map((cert) => (
                      <li key={cert} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{cert}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {/* Areas of Expertise */}
              {expList.length > 0 ? (
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <h2 className="text-2xl font-semibold mb-4">{t.expertise}</h2>
                  <div className="flex flex-wrap gap-2">
                    {expList.map((skill) => (
                      <span
                        key={skill}
                        className="px-4 py-2 bg-cyan-50 text-cyan-700 rounded-lg text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}

              {/* Awards */}
              {awardList.length > 0 ? (
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <div className="flex items-center gap-3 mb-4">
                    <Star className="w-6 h-6 text-cyan-600" />
                    <h2 className="text-2xl font-semibold">{t.awards}</h2>
                  </div>
                  <ul className="space-y-2">
                    {awardList.map((award) => (
                      <li key={award} className="flex items-start gap-3">
                        <Star className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{award}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {/* Languages */}
              {langList.length > 0 ? (
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <h2 className="text-2xl font-semibold mb-4">{t.languages}</h2>
                  <div className="flex gap-2 flex-wrap">
                    {langList.map((l) => (
                      <span key={l} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm">
                        {l}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <AnimatedSection className="py-20 bg-gradient-to-r from-cyan-600 to-teal-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl text-white mb-6">{t.ctaTitle}</h2>
          <p className="text-xl text-cyan-100 mb-8 max-w-2xl mx-auto">{t.ctaText}</p>
          <Link
            to={withLang("/contact", lang)}
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-cyan-600 rounded-xl hover:bg-gray-100 transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            <Calendar className="w-5 h-5" />
            {t.bookNow}
          </Link>
        </div>
      </AnimatedSection>
    </div>
  );
}
