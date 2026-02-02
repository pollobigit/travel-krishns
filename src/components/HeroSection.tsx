import React from 'react';
import { Plane, Heart, Users } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white">
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80)',
          backgroundBlendMode: 'overlay'
        }}
      ></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            TUSHITA TOURS AND TRAVELS.<br />
            <span className="text-yellow-300">Serve With Heart.</span>
          </h1>

          <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto leading-relaxed">
            We are a travel agency driven by service — creating unforgettable journeys
            while uplifting the lives of persons with disabilities.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-12 max-w-5xl mx-auto">
            <div className="flex items-center space-x-2 bg-blue-900/60 backdrop-blur-sm px-6 py-2.5 rounded-full border border-blue-400/30">
              <Plane className="h-5 w-5 text-yellow-400" />
              <span className="font-bold text-white text-sm whitespace-nowrap">Domestic & International Tours</span>
            </div>
            <div className="flex items-center space-x-2 bg-blue-900/60 backdrop-blur-sm px-6 py-2.5 rounded-full border border-blue-400/30">
              <Users className="h-5 w-5 text-yellow-400" />
              <span className="font-bold text-white text-sm whitespace-nowrap">Accessible Travel Solutions</span>
            </div>
            <div className="flex items-center space-x-2 bg-blue-900/60 backdrop-blur-sm px-6 py-2.5 rounded-full border border-blue-400/30">
              <Heart className="h-5 w-5 text-yellow-400" />
              <span className="font-bold text-white text-sm whitespace-nowrap">Social Work & Community Support</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/services" className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-4 px-8 rounded-lg transition-transform hover:scale-105 duration-200 text-lg shadow-lg">
              Book Your Journey
            </a>
            <a href="/mission" className="bg-white/10 hover:bg-white/20 border-2 border-white backdrop-blur-md text-white font-bold py-4 px-8 rounded-lg transition-transform hover:scale-105 duration-200 text-lg shadow-lg">
              Support Our Mission
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;