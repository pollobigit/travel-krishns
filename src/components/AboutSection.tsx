import React from 'react';
import { Target, Heart, Globe } from 'lucide-react';

const AboutSection = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Who We Are</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
              alt="Beautiful mountain landscape representing our travel destinations"
              className="rounded-lg shadow-lg w-full h-96 object-cover"
            />
          </div>

          <div className="space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed">
              We are a professional travel agency committed to delivering safe, comfortable,
              and memorable travel experiences. At the same time, we actively work for the
              empowerment, inclusion, and dignity of disabled persons through social initiatives.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed font-semibold">
              For us, travel is not just business — it is a tool to create positive change in society.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                  <Globe className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900">Professional Travel</h3>
                <p className="text-sm text-gray-600 mt-1">Safe & memorable experiences</p>
              </div>

              <div className="text-center">
                <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                  <Heart className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900">Social Impact</h3>
                <p className="text-sm text-gray-600 mt-1">Empowering disabled persons</p>
              </div>

              <div className="text-center">
                <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                  <Target className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-900">Purpose Driven</h3>
                <p className="text-sm text-gray-600 mt-1">Creating positive change</p>
              </div>
            </div>

            <div className="pt-4">
              <a href="/about" className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200">
                Learn More About Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;