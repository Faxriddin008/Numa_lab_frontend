import { BrowserRouter as Router, Routes, Route, Navigate, useParams } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { ScrollToTop } from "./components/ScrollToTop";

import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Services } from "./pages/Services";
import { ServiceDetail } from "./pages/ServiceDetail";
import { Doctors } from "./pages/Doctors";
import { DoctorDetail } from "./pages/DoctorDetail";
import { Checkups } from "./pages/Checkups";
import { Prices } from "./pages/Prices";
import { Blog } from "./pages/Blog";
import { BlogDetail } from "./pages/BlogDetail";
import { Contact } from "./pages/Contact";
import { FAQ } from "./pages/FAQ";
import { NotFound } from "./pages/NotFound";

/** ✅ Dynamic redirects without window.location hacks */
function RedirectServiceId() {
  const { id } = useParams();
  return <Navigate to={`/uz/services/${id}`} replace />;
}
function RedirectDoctorId() {
  const { id } = useParams();
  return <Navigate to={`/uz/doctors/${id}`} replace />;
}
function RedirectBlogId() {
  const { id } = useParams();
  return <Navigate to={`/uz/blog/${id}`} replace />;
}

export default function App() {
  return (
    <Router>
      {/* ✅ har page change bo'lsa tepaga qaytaradi + tugma */}
      <ScrollToTop />

      <div className="min-h-screen flex flex-col">
        <Navbar />

        <main className="flex-grow">
          <Routes>
            {/* Default redirect */}
            <Route path="/" element={<Navigate to="/uz" replace />} />

            {/* No-prefix redirects */}
            <Route path="/about" element={<Navigate to="/uz/about" replace />} />
            <Route path="/services" element={<Navigate to="/uz/services" replace />} />
            <Route path="/services/:id" element={<RedirectServiceId />} />

            <Route path="/doctors" element={<Navigate to="/uz/doctors" replace />} />
            <Route path="/doctors/:id" element={<RedirectDoctorId />} />

            <Route path="/checkups" element={<Navigate to="/uz/checkups" replace />} />
            <Route path="/prices" element={<Navigate to="/uz/prices" replace />} />

            <Route path="/blog" element={<Navigate to="/uz/blog" replace />} />
            <Route path="/blog/:id" element={<RedirectBlogId />} />

            <Route path="/contact" element={<Navigate to="/uz/contact" replace />} />
            <Route path="/faq" element={<Navigate to="/uz/faq" replace />} />

            {/* Language-prefixed routes */}
            <Route path="/:lang" element={<Home />} />
            <Route path="/:lang/about" element={<About />} />
            <Route path="/:lang/services" element={<Services />} />
            <Route path="/:lang/services/:id" element={<ServiceDetail />} />
            <Route path="/:lang/doctors" element={<Doctors />} />
            <Route path="/:lang/doctors/:id" element={<DoctorDetail />} />
            <Route path="/:lang/checkups" element={<Checkups />} />
            <Route path="/:lang/prices" element={<Prices />} />
            <Route path="/:lang/blog" element={<Blog />} />
            <Route path="/:lang/blog/:id" element={<BlogDetail />} />
            <Route path="/:lang/contact" element={<Contact />} />
            <Route path="/:lang/faq" element={<FAQ />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}
