import React from 'react';
import { Accessibility, Car, Building2, Users, Heart } from 'lucide-react';

const AccessibleTravelSection = () => {
  const features = [
    {
      icon: Car,
      title: 'Wheelchair-friendly transport',
      description: 'Accessible vehicles and transportation options where available'
    },
    {
      icon: Building2,
      title: 'Accessible hotels & facilities',
      description: 'Carefully selected accommodations with proper accessibility features'
    },
    {
      icon: Users,
      title: 'Personalized travel assistance',
      description: 'Dedicated support staff to ensure comfortable travel experience'
    },
    {
      icon: Heart,
      title: 'Patient, trained staff support',
      description: 'Compassionate team trained in disability awareness and support'
    }
  ];

  return (
    <section className="py-16 bg-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <Accessibility className="h-12 w-12 text-blue-600" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Travel for Everyone</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            We believe travel should be inclusive.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Our special arrangements for disabled persons include:
            </h3>

            <div className="space-y-6">
              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="bg-blue-100 rounded-lg p-3 flex-shrink-0">
                      <IconComponent className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-1">{feature.title}</h4>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <div className="flex-1 p-6 bg-white rounded-lg shadow-sm border-l-4 border-blue-600">
                <p className="text-lg font-semibold text-gray-900 italic">
                  "Because every person deserves to explore the world with dignity."
                </p>
              </div>
              <div className="flex items-center">
                <a href="/accessible" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200 shadow-md whitespace-nowrap">
                  View Details
                </a>
              </div>
            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
              alt="Person in wheelchair enjoying travel destination with accessible facilities"
              className="rounded-lg shadow-lg w-full h-96 object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AccessibleTravelSection;