import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Car, Building2, Users, Heart, Accessibility, ShieldCheck, ChevronDown, ChevronUp } from 'lucide-react';

export default function Accessible() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const pillars = [
    {
      icon: <Car className="h-8 w-8" />,
      title: "Adapted Transportation",
      description: "We provide vehicles equipped with ramps and lifts, ensuring comfortable transfers between airports, hotels, and tourist sites."
    },
    {
      icon: <Building2 className="h-8 w-8" />,
      title: "Verified Accommodations",
      description: "Every hotel in our network is physically audited for widened doorways, roll-in showers, and grab bars."
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Specialized On-Ground Staff",
      description: "Our travel assistants are trained in disability etiquette and personal care, providing support whenever needed."
    }
  ];

  const faqs = [
    {
      question: "How do you verify the accessibility of a destination?",
      answer: "Our team conducts physical on-site audits. We don't just take the hotel's word for it; we measure door widths, test ramp gradients, and check the height of bathroom fixtures ourselves."
    },
    {
      question: "Can you provide medical equipment like oxygen or hospital beds?",
      answer: "Yes, through our local medical partners, we can arrange for rentals of wheelchairs, oxygen concentrators, hospital beds, and other specialized equipment to be ready at your destination."
    },
    {
      question: "Is there a limit to the level of disability you can accommodate?",
      answer: "We strive to accommodate everyone. Whether it's physical, sensory, or cognitive differences, we work closely with you to create a customized plan that ensures safety and enjoyment."
    },
    {
      question: "Do you handle air travel assistance?",
      answer: "Absolutely. We coordinate with airlines to ensure gate-to-gate assistance, aisle chair availability, and proper handling of your personal mobility equipment."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main>
        {/* Banner */}
        <section className="bg-blue-600 py-20 text-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 relative z-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-10">
              <div className="md:w-3/5">
                <div className="inline-flex items-center space-x-2 bg-blue-500/30 px-4 py-2 rounded-full mb-6">
                  <Accessibility className="h-5 w-5" />
                  <span className="text-sm font-semibold uppercase tracking-wider">Inclusive Travel Specialists</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Travel Should Not Have Boundaries.</h1>
                <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                  We specialize in making the 'impossible' destinations accessible.
                  Because everyone deserves the dignity of exploring the world.
                </p>
              </div>
              <div className="md:w-2/5">
                <img
                  src="https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=800&q=80"
                  alt="Inclusive hiking team"
                  className="rounded-2xl shadow-2xl rotate-3"
                />
              </div>
            </div>
          </div>
        </section>

        {/* The Three Pillars */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Foundation of Accessibility</h2>
              <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {pillars.map((pillar, index) => (
                <div key={index} className="text-center group">
                  <div className="w-20 h-20 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                    <div className="text-blue-600 group-hover:text-white transition-colors duration-300">
                      {pillar.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{pillar.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Feature List */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="lg:w-1/2">
                <h2 className="text-3xl font-bold text-gray-900 mb-8">What Makes Us Different?</h2>
                <div className="space-y-6">
                  {[
                    "Pre-travel assessment of specific needs",
                    "Emergency medical coordination protocols",
                    "Aisle-chair and gate-assist coordination",
                    "Dietary requirement management",
                    "Mobility equipment rental & repair support"
                  ].map((item, id) => (
                    <div key={id} className="flex items-center space-x-4">
                      <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                        <ShieldCheck className="h-4 w-4 text-green-600" />
                      </div>
                      <span className="text-lg text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="lg:w-1/2">
                <div className="grid grid-cols-2 gap-4">
                  <img src="https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?auto=format&fit=crop&w=400&q=80" className="rounded-xl h-64 w-full object-cover" alt="Travelers" />
                  <img src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=400&q=80" className="rounded-xl h-64 w-full object-cover mt-8" alt="Nature" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Accessibility FAQ</h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="border border-gray-200 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full text-left px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-bold text-gray-900">{faq.question}</span>
                    {openFaq === index ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                  </button>
                  {openFaq === index && (
                    <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                      <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final Statement */}
        <section className="py-20 bg-gray-900 text-white text-center">
          <div className="max-w-4xl mx-auto px-4">
            <p className="text-2xl font-serif italic mb-8">
              "Accessibility is not a feature; it is a fundamental human rights.
              We are here to ensure that right is respected across the globe."
            </p>
            <a href="/contact" className="inline-block px-10 py-4 bg-white text-gray-900 rounded-full font-bold hover:bg-blue-50 transition-all">
              Request Your Assessment
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}