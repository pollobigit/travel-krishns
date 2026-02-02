import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Heart, GraduationCap, Lightbulb, Users, TrendingUp, Target, Landmark, Handshake } from 'lucide-react';

export default function Mission() {
  const metrics = [
    { label: "NGO Partners", value: "25+", icon: <Landmark className="h-6 w-6 text-blue-600" /> },
    { label: "Lives Impacted", value: "1,200+", icon: <Users className="h-6 w-6 text-green-600" /> },
    { label: "States Covered", value: "12", icon: <TrendingUp className="h-6 w-6 text-purple-600" /> },
    { label: "Revenue Reinjection", value: "15%", icon: <Heart className="h-6 w-6 text-red-600" /> }
  ];

  const initiatives = [
    {
      icon: <GraduationCap className="h-8 w-8 text-red-600" />,
      title: "Impactful Education",
      description: "We sponsor vocational training programs for young adults with disabilities, focusing on hospitality and digital skills."
    },
    {
      icon: <Lightbulb className="h-8 w-8 text-red-600" />,
      title: "Digital Inclusion",
      description: "Developing accessible technology to help persons with sensory impairments navigate new environments independently."
    },
    {
      icon: <Handshake className="h-8 w-8 text-red-600" />,
      title: "Family Support",
      description: "Providing counseling and resource mapping for families of children with profound disabilities."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main>
        {/* Banner */}
        <section className="bg-red-600 py-20 text-white relative overflow-hidden text-center">
          <div className="max-w-7xl mx-auto px-4 relative z-10">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">More Than a Travel Agency.</h1>
            <p className="text-xl text-red-100 max-w-3xl mx-auto leading-relaxed">
              We are a social enterprise dedicated to empowering the 1 billion persons
              worldwide living with disabilities.
            </p>
          </div>
          <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent"></div>
        </section>

        {/* Impact Dashboard */}
        <section className="py-16 -mt-12 relative z-20">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {metrics.map((metric, id) => (
                <div key={id} className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 text-center">
                  <div className="flex justify-center mb-4">{metric.icon}</div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">{metric.value}</div>
                  <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">{metric.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* The Why */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Our Mission Matters</h2>
                <div className="w-20 h-1 bg-red-500 mb-8"></div>
                <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
                  <p>
                    For too long, the travel industry has viewed accessibility as a compliance checkbox.
                    We view it as a primary mission. But our work goes beyond just travel.
                  </p>
                  <p>
                    Economic independence is the most powerful tool for dignity.
                    That's why TUSHITA TOURS AND TRAVELS operates as a dual-engine model:
                    our travel services provide the funding, while our social initiatives
                    directly address the barriers to employment and inclusion for disabled individuals.
                  </p>
                  <div className="p-6 bg-red-50 rounded-xl border-l-4 border-red-500">
                    <p className="font-bold text-red-900 italic">
                      "We don't give charity; we build capacity."
                    </p>
                  </div>
                </div>
              </div>
              <div>
                <img
                  src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80"
                  alt="Inclusive workplace"
                  className="rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Key Initiatives */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Focus Areas for 2026</h2>
              <p className="text-gray-600">Our current strategic initiatives aimed at long-term systemic change.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {initiatives.map((item, id) => (
                <div key={id} className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 hover:scale-105 transition-transform duration-300">
                  <div className="mb-6">{item.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SDG Alignment */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-12">Global Alignment</h2>
            <div className="flex flex-wrap justify-center gap-8">
              {[
                { label: "Reduced Inequalities", id: "10" },
                { label: "Decent Work & Growth", id: "8" },
                { label: "Sustainable Communities", id: "11" },
                { label: "Quality Education", id: "4" }
              ].map((sdg, i) => (
                <div key={i} className="flex items-center space-x-3 px-6 py-3 bg-gray-100 rounded-full">
                  <span className="font-black text-gray-400">SDG {sdg.id}</span>
                  <span className="font-bold text-gray-700">{sdg.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Corporate Partnership */}
        <section className="py-20 bg-gray-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
              <div className="lg:w-1/2">
                <h2 className="text-3xl font-bold mb-6">For Corporate & NGO Partners</h2>
                <p className="text-xl text-gray-400 mb-10">
                  Looking to align your CSR initiatives with a professional travel partner?
                  Let's discuss how we can create shared value and measurable impact.
                </p>
                <div className="flex gap-4">
                  <a href="/contact" className="px-8 py-4 bg-red-600 text-white rounded-lg font-bold hover:bg-red-700 transition-all">
                    Partner With Us
                  </a>
                  <a href="/about" className="px-8 py-4 border border-gray-700 text-white rounded-lg font-bold hover:bg-gray-800 transition-all">
                    Read Annual Report
                  </a>
                </div>
              </div>
              <div className="lg:w-1/2 flex justify-center">
                <Target className="h-64 w-64 text-red-600 opacity-20" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}