import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Target, Heart, Globe, Users, Shield, Award } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: <Globe className="h-8 w-8 text-blue-600" />,
      title: "Global Reach",
      description: "Connecting travelers with unique destinations and NGOs worldwide to create meaningful cultural exchanges."
    },
    {
      icon: <Heart className="h-8 w-8 text-red-600" />,
      title: "Social Compassion",
      description: "Our core mission is to support and uplift persons with disabilities through active involvement and sustainable funding."
    },
    {
      icon: <Shield className="h-8 w-8 text-green-600" />,
      title: "Unwavering Ethics",
      description: "We operate with total transparency, ensuring that every trip contributes directly to the communities we serve."
    },
    {
      icon: <Award className="h-8 w-8 text-purple-600" />,
      title: "Exceptional Quality",
      description: "Delivering premium travel experiences with meticulous attention to detail and personal safety."
    }
  ];

  const team = [
    {
      name: "Tushita Pandey",
      role: "Visionary Founder",
      image: "/team-1.png",
      bio: "A travel enthusiast with a passion for social change and inclusive tourism."
    },
    {
      name: "Krishna Singh",
      role: "Head of Operations",
      image: "/krishna.jpeg",
      bio: "Expert in logistics and accessible infrastructure for global expeditions."
    },
    {
      name: "Sarah Chen",
      role: "NGO Relations",
      image: "/team-3.png",
      bio: "Dedicated to bridging the gap between corporate travel and grassroots social impact."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative py-20 bg-blue-900 text-white overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <img
              src="/about-hero.png"
              alt="World map background"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Journey & Purpose</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              We believe travel is more than just sightseeing. It's an opportunity to connect,
              to learn, and to leave a positive footprint on the world.
            </p>
          </div>
        </section>

        {/* Our Story Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="lg:w-1/2">
                <img
                  src="/our-story.png"
                  alt="Inclusive group travel"
                  className="rounded-2xl shadow-2xl"
                />
              </div>
              <div className="lg:w-1/2">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">The Story Behind TUSHITA TOURS AND TRAVELS</h2>
                <div className="w-20 h-1 bg-blue-600 mb-6"></div>
                <div className="space-y-4 text-gray-700 leading-relaxed text-lg">
                  <p>
                    Founded in 2026, TUSHITA TOURS AND TRAVELS was born from a simple yet powerful realization:
                    the travel industry has the potential to be one of the greatest forces for social inclusion in history.
                  </p>
                  <p>
                    We noticed that while the world was becoming more connected, many individuals—particularly
                    those with disabilities—remained on the sidelines of the global travel experience.
                    Simultaneously, incredible NGOs were struggling to find sustainable ways to fund their direct-impact work.
                  </p>
                  <p>
                    Our mission is to bridge these gaps. Every journey we plan is designed to be fully inclusive
                    and to directly support our network of NGO partners, ensuring that your joy of discovery
                    translates into a child's education or a community's empowerment.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">The Values That Guide Us</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">These four pillars are at the heart of everything we do, from choosing our partners to designing our itineraries.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div key={index} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div className="mb-4 inline-block p-3 bg-gray-50 rounded-lg">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-16">The Team Behind the Mission</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {team.map((member, index) => (
                <div key={index} className="group">
                  <div className="relative mb-6 overflow-hidden rounded-2xl aspect-square bg-gray-50">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600 italic">"{member.bio}"</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-blue-600 text-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6">Want to be part of our story?</h2>
            <p className="text-xl text-blue-100 mb-10">
              Join us in creating a world where travel is accessible to all and every journey
              has a deeper meaning.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a href="/contact" className="px-8 py-3 bg-white text-blue-600 rounded-full font-bold hover:bg-blue-50 transition-colors">
                Contact Us
              </a>
              <a href="/services" className="px-8 py-3 bg-blue-700 text-white rounded-full font-bold hover:bg-blue-800 transition-colors">
                Explore Services
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}