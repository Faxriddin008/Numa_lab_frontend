import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { AnimatedSection } from '../components/AnimatedSection';
import { useEffect, useMemo, useState } from 'react';
import { getDoctors, pickLang } from '../api/endpoints';
import { mediaUrl } from '../api/http';
import { useLang, withLang } from '../app/lang';
import { Award, GraduationCap, Users, ArrowRight, Mail, Phone } from 'lucide-react';

export function Doctors() {
  const lang = useLang();
  const [doctors, setDoctors] = useState<any[]>([]);

  useEffect(() => {
    getDoctors()
      .then((d) => setDoctors(Array.isArray(d) ? d : []))
      .catch(() => setDoctors([]));
  }, []);

  const normalized = useMemo(() => {
    return doctors.map((d) => {
      const specialty = pickLang(d, 'specialty', lang);
      return {
        id: String(d.id ?? ''),
        full_name: d.full_name ?? d.name ?? '',
        specialty,
        image: d.image ? mediaUrl(d.image) : '',
      };
    });
  }, [doctors, lang]);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-cyan-50 via-white to-teal-50 pt-32 pb-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl mb-6">Bizning shifokorlar</h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Meet our team of highly qualified medical professionals dedicated to providing exceptional diagnostic care
            </p>
          </motion.div>
        </div>  
      </section>

      {/* Doctors Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {normalized.map((doctor, index) => (
              <motion.div
                key={doctor.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <Link to={withLang(`/doctors/${doctor.id}`, lang)}>
                  <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
                    {/* Doctor Image */}
                    <div className="relative overflow-hidden bg-gradient-to-br from-cyan-100 to-teal-100 aspect-square">
                      <div className="absolute inset-0 flex items-center justify-center bg-cover bg-center bg-no-repeat ">
                        {doctor.image ? (
                          <img src={doctor.image} alt={doctor.full_name} className="w-full h-full object-cover" />
                        ) : (
                          <Users className="w-32 h-32 text-cyan-300" strokeWidth={1.5} />
                        )}
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                      <div className="absolute bottom-6 left-6 right-6">
                        <h3 className="text-2xl font-semibold text-white mb-1">{doctor.full_name}</h3>
                        <p className="text-cyan-100">{doctor.specialty}</p>
                      </div>
                    </div>

                    {/* Doctor Info */}
                    <div className="p-6">
                      <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                        <Award className="w-4 h-4 text-cyan-600" />
                        <span>{doctor.specialty || 'Doctor'}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                        <GraduationCap className="w-4 h-4 text-cyan-600" />
                        <span>NUMA Diagnostics</span>
                      </div>
                      <p className="text-gray-600 mb-4 line-clamp-2">{doctor.full_name}</p>
                      <div className="text-cyan-600 font-medium flex items-center gap-2 group-hover:gap-3 transition-all">
                        View Profile
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <AnimatedSection className="py-20 bg-gradient-to-br from-cyan-600 to-teal-600 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4">Our Medical Excellence</h2>
            <p className="text-xl text-cyan-100 max-w-2xl mx-auto">
              Trusted by thousands of patients for accurate diagnostics
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { number: '25+', label: 'Specialist Doctors' },
              { number: '50K+', label: 'Patients Served' },
              { number: '100+', label: 'Combined Years' },
              { number: '98%', label: 'Satisfaction Rate' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl font-bold mb-2">{stat.number}</div>
                <div className="text-cyan-100">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* CTA Section */}
      <AnimatedSection className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl mb-6">Schedule a Consultation</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Connect with our expert doctors for personalized diagnostic care
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-600 to-teal-600 text-white rounded-xl hover:from-cyan-700 hover:to-teal-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            Book Appointment
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </AnimatedSection>
    </div>
  );
}
