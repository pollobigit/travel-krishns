import React from 'react';
import { MapPin, Plane, Users, Church, Building, Bed } from 'lucide-react';

const ServicesSection = () => {
  const services = [
    {
      icon: MapPin,
      title: 'Domestic Tour Packages',
      description: 'Explore the beauty of India with our carefully curated domestic travel packages.',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      icon: Plane,
      title: 'International Tour Packages',
      description: 'Discover the world with our comprehensive international travel solutions.',
      color: 'bg-green-100 text-green-600'
    },
    {
      icon: Users,
      title: 'Group Tours & Educational Tours',
      description: 'Perfect for schools, colleges, and organizations seeking group travel experiences.',
      color: 'bg-purple-100 text-purple-600'
    },
    {
      icon: Church,
      title: 'Pilgrimage & Spiritual Tours',
      description: 'Sacred journeys to holy destinations with proper arrangements and guidance.',
      color: 'bg-orange-100 text-orange-600'
    },
    {
      icon: Building,
      title: 'Corporate & Customized Travel Plans',
      description: 'Tailored business travel solutions and customized itineraries for your needs.',
      color: 'bg-red-100 text-red-600'
    },
    {
      icon: Bed,
      title: 'Hotel Bookings & Transport Services',
      description: 'Complete travel support including accommodation and transportation arrangements.',
      color: 'bg-indigo-100 text-indigo-600'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Travel Services We Offer</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We focus on comfort, safety, transparency, and customer satisfaction in all our travel services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div key={index} className="bg-gray-50 rounded-lg p-6 hover:shadow-lg transition-shadow duration-300">
                <div className={`w-12 h-12 rounded-lg ${service.color} flex items-center justify-center mb-4`}>
                  <IconComponent className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <a href="/services" className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200">
            View All Services
          </a>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;