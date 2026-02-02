import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { MapPin, Plane, Users, Shield, Headphones, Calendar, CheckCircle2, ArrowRight } from 'lucide-react';

export default function Services() {
  const primaryServices = [
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Domestic Explorations",
      description: "From the majestic Himalayas to the serene backwaters of Kerala, we curate deep-dive journeys across India.",
      features: ["Customized Itineraries", "Local Vetted Guides", "Luxury Transport"],
      color: "blue"
    },
    {
      icon: <Plane className="h-6 w-6" />,
      title: "International Expeditions",
      description: "Global travel made simple. We handle everything from visa assistance to local logistics in over 50 countries.",
      features: ["Visa Support", "Currency Assistance", "Global Concierge"],
      color: "green"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Impact-Driven Group Tours",
      description: "Designed for schools, NGOs, and corporate teams looking for a blend of adventure and social impact.",
      features: ["Team Building", "NGO Visits", "Workshops"],
      color: "purple"
    }
  ];

  const valueAdds = [
    {
      icon: <Shield className="h-6 w-6 text-red-600" />,
      title: "Safety First",
      description: "Rigorous safety audits for all vendors and 24/7 on-ground support for every traveler."
    },
    {
      icon: <Headphones className="h-6 w-6 text-blue-600" />,
      title: "Personalized Support",
      description: "A dedicated travel consultant for every booking, ensuring your needs are met at every step."
    },
    {
      icon: <Calendar className="h-6 w-6 text-orange-600" />,
      title: "Flexible Planning",
      description: "We understand plans change. Enjoy easy rescheduling and transparent cancellation policies."
    }
  ];

  const steps = [
    { title: "Consultation", desc: "Share your travel dreams and specific needs with our expert consultants." },
    { title: "Tailored Plan", desc: "We design a 100% customized itinerary that balances adventure and accessibility." },
    { title: "NGO Alignment", desc: "Select which social cause your trip will help support through our NGO network." },
    { title: "Seamless Execution", desc: "Travel with peace of mind as we manage every detail from takeoff to return." }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main>
        {/* Banner */}
        <section className="bg-gray-900 py-16 text-white text-center">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Travel Services</h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">Comprehensive travel solutions with a heart, designed for everyone.</p>
          </div>
        </section>

        {/* Core Services */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {primaryServices.map((service, index) => (
                <div key={index} className="border border-gray-100 rounded-2xl p-8 hover:border-blue-200 hover:shadow-xl transition-all duration-300">
                  <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-6 bg-${service.color}-100 text-${service.color}-600`}>
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-gray-700">
                        <CheckCircle2 className={`h-5 w-5 mr-3 text-${service.color}-500`} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* The Process */}
        <section className="py-20 bg-blue-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-16">How We Create Your Journey</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {steps.map((step, index) => (
                <div key={index} className="relative">
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-6 relative z-10">
                    {index + 1}
                  </div>
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-6 left-1/2 w-full h-0.5 bg-blue-200"></div>
                  )}
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Value Propositions */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {valueAdds.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ready to Start? */}
        <section className="py-20 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Ready to Plan Your Next Adventure?</h2>
            <p className="text-gray-600 mb-10 max-w-2xl mx-auto">
              Whether it's a family vacation, a corporate retreats, or a solo expedition, let's make it purposeful.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center px-8 py-4 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-all gap-2"
            >
              Get a Free Quote <ArrowRight className="h-5 w-5" />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}