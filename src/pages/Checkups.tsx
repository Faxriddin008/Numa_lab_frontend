import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { AnimatedSection } from '../components/AnimatedSection';
import { useEffect, useMemo, useState } from 'react';
import { getCheckups, pickLang } from '../api/endpoints';
import { useLang, withLang } from '../app/lang';
import {
  CheckCircle,
  Heart,
  Activity,
  Shield,
  ArrowRight,
  Users,
  Clock,
  FileText
} from 'lucide-react';

// ✅ so'mni nuqtali format: 1290000 => 1.290.000
function formatUZS(value: any) {
  const n = typeof value === 'string' ? parseInt(value, 10) : Number(value);
  if (!Number.isFinite(n)) return '';
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function Checkups() {
  const lang = useLang();
  const [apiPackages, setApiPackages] = useState<any[]>([]);

  useEffect(() => {
    getCheckups()
      .then((d) => setApiPackages(Array.isArray(d) ? d : []))
      .catch(() => setApiPackages([]));
  }, []);

  const mappedFromApi = useMemo(() => {
    return apiPackages.map((p, idx) => {
      const name = pickLang(p, 'name', lang) || 'Check-up';
      const description = pickLang(p, 'description', lang) || '';

      // ✅ duration_uz/duration_ru
      const duration = pickLang(p, 'duration', lang) || '';

      // ✅ target_uz/target_ru (sizda ideal o‘rnida ishlaydi)
      const ideal = pickLang(p, 'target', lang) || '';

      // ✅ Included Tests: tests[]
      const features =
        Array.isArray(p.tests)
          ? p.tests
            .map((t: any) => pickLang(t, 'title', lang))
            .filter(Boolean)
          : [];

      // ✅ Key Benefits: benefits[]
      const benefits =
        Array.isArray(p.benefits)
          ? p.benefits
            .map((b: any) => pickLang(b, 'title', lang))
            .filter(Boolean)
          : [];

      // ✅ Narx: so'mda + unit
      const unit = pickLang(p, 'price_unit', lang) || (lang === 'ru' ? 'пакет' : 'paket');
      const priceNum = p.price ?? 0;
      const price = priceNum ? `${formatUZS(priceNum)} so'm` : '';

      return {
        id: String(p.id ?? idx),
        name,
        price,
        duration,
        ideal,
        icon: idx % 3 === 0 ? Activity : idx % 3 === 1 ? Heart : Shield,
        color:
          idx % 3 === 0
            ? 'from-blue-500 to-cyan-500'
            : idx % 3 === 1
              ? 'from-rose-500 to-pink-500'
              : 'from-purple-500 to-indigo-500',
        description,
        features,
        benefits,
        unitLabel: unit, // ✅ per package o‘rniga ishlatamiz
        featured: Boolean(p.featured), // backendda bo‘lmasa false
      };
    });
  }, [apiPackages, lang]);

  // API bo‘lsa shuni ko‘rsatadi, bo‘lmasa demo data
  const packages =
    mappedFromApi.length
      ? mappedFromApi
      : [
        {
          id: 'basic',
          name: 'Basic Health Check',
          price: '199.000 so\'m',
          duration: '2-3 soat',
          ideal: 'Yoshlar (18-35)',
          icon: Activity,
          color: 'from-blue-500 to-cyan-500',
          description: 'Umumiy sog‘liq holatini baholash uchun basic tekshiruv',
          features: ['CBC', 'Lipid', 'Glyukoza'],
          benefits: ['Erta aniqlash', 'Nazorat', 'Profilaktika'],
          unitLabel: "paket",
          featured: false,
        },
      ];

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
            <h1 className="text-5xl mb-6">Health Check-up Packages</h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Comprehensive health screening packages tailored to your needs. Choose the right package for complete peace of mind.
            </p>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto mt-12"
          >
            {[
              { icon: Users, label: '10,000+ Screenings', color: 'text-cyan-600' },
              { icon: Clock, label: 'Quick Results', color: 'text-teal-600' },
              { icon: FileText, label: 'Detailed Reports', color: 'text-blue-600' }
            ].map((item) => (
              <div key={item.label} className="bg-white rounded-xl p-4 shadow-lg flex items-center gap-4">
                <item.icon className={`w-8 h-8 ${item.color}`} />
                <span className="font-medium text-gray-700">{item.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8">
            {packages.map((pkg, index) => {
              const Icon = pkg.icon;
              return (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 ${pkg.featured ? 'ring-2 ring-cyan-500 lg:scale-105' : 'border border-gray-100'
                    }`}
                >
                  {pkg.featured && (
                    <div className="bg-gradient-to-r from-cyan-600 to-teal-600 text-white text-center py-2 px-4 text-sm font-medium">
                      ⭐ Most Popular Package
                    </div>
                  )}

                  <div className="p-8">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <div className={`w-14 h-14 bg-gradient-to-br ${pkg.color} rounded-2xl flex items-center justify-center mb-4`}>
                          <Icon className="w-7 h-7 text-white" />
                        </div>
                        <h3 className="text-2xl font-semibold mb-2">{pkg.name}</h3>
                        <p className="text-gray-600 text-sm mb-2">{pkg.description}</p>

                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          {!!pkg.duration && (
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {pkg.duration}
                            </span>
                          )}
                          {!!pkg.ideal && (
                            <span className="flex items-center gap-1">
                              <Users className="w-4 h-4" />
                              {pkg.ideal}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="text-3xl font-bold text-cyan-600">{pkg.price}</div>
                        <div className="text-sm text-gray-500">per {pkg.unitLabel}</div>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">Included Tests:</h4>
                      <div className="grid gap-2 max-h-64 overflow-y-auto pr-3 scrollbar-thin">
                        {(pkg.features ?? []).map((feature: string) => (
                          <div key={feature} className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                            <span className="text-sm text-gray-600">{feature}</span>
                          </div>
                        ))}
                        {!pkg.features?.length && (
                          <div className="text-sm text-gray-400">No tests listed</div>
                        )}
                      </div>
                    </div>

                    {/* Benefits */}
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">Key Benefits:</h4>
                      <div className="flex flex-wrap gap-2">
                        {(pkg.benefits ?? []).map((benefit: string) => (
                          <span key={benefit} className="px-3 py-1 bg-cyan-50 text-cyan-700 rounded-full text-xs">
                            {benefit}
                          </span>
                        ))}
                        {!pkg.benefits?.length && (
                          <span className="text-sm text-gray-400">No benefits listed</span>
                        )}
                      </div>
                    </div>

                    {/* CTA */}
                    <Link
                      to={withLang('/contact', lang)}
                      className={`block text-center py-3 rounded-xl transition-all duration-200 font-medium ${pkg.featured
                          ? 'bg-gradient-to-r from-cyan-600 to-teal-600 text-white hover:from-cyan-700 hover:to-teal-700 shadow-lg'
                          : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                        }`}
                    >
                      Book This Package
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <AnimatedSection className="py-20 bg-gradient-to-br from-gray-50 to-cyan-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4">Why Choose Our Packages?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive care with professional expertise
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: 'Comprehensive', description: 'All-inclusive packages covering essential health parameters' },
              { icon: Users, title: 'Expert Team', description: 'Experienced doctors and certified technicians' },
              { icon: Clock, title: 'Quick Reports', description: 'Fast turnaround with detailed health insights' },
              { icon: Heart, title: 'Personalized Care', description: 'Customized recommendations based on your results' }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-lg text-center"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-cyan-100 to-teal-100 rounded-2xl mb-4">
                  <feature.icon className="w-7 h-7 text-cyan-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* CTA Section */}
      <AnimatedSection className="py-20 bg-gradient-to-r from-cyan-600 to-teal-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl text-white mb-6">Ready to Invest in Your Health?</h2>
          <p className="text-xl text-cyan-100 mb-8 max-w-2xl mx-auto">
            Book your health check-up package today and take the first step towards a healthier life
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to={withLang('/contact', lang)}
              className="px-8 py-4 bg-white text-cyan-600 rounded-xl hover:bg-gray-100 transform hover:scale-105 transition-all duration-200 shadow-lg flex items-center gap-2"
            >
              Book Package
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to={withLang('/prices', lang)}
              className="px-8 py-4 bg-cyan-700 text-white rounded-xl hover:bg-cyan-800 transition-all duration-200"
            >
              View All Prices
            </Link>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
