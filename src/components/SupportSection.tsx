import React from 'react';
import { Plane, Users, Handshake, Heart } from 'lucide-react';

const SupportSection = () => {
  const ways = [
    {
      icon: Plane,
      title: 'Travel with us',
      description: 'Book your next journey and experience our inclusive travel services',
      action: 'Book Now'
    },
    {
      icon: Users,
      title: 'Recommend us to others',
      description: 'Share our mission with friends and family who value inclusive travel',
      action: 'Share'
    },
    {
      icon: Handshake,
      title: 'Collaborate for social programs',
      description: 'Partner with us to create meaningful social impact initiatives',
      action: 'Partner'
    },
    {
      icon: Heart,
      title: 'Volunteer or support our initiatives',
      description: 'Join our mission to empower and support disabled persons',
      action: 'Volunteer'
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How You Can Support</h2>
          <div className="w-24 h-1 bg-green-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Together, we can travel far and uplift lives. Here's how you can be part of our mission.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {ways.map((way, index) => {
            const IconComponent = way.icon;
            return (
              <div key={index} className="bg-white rounded-lg p-6 shadow-sm hover:shadow-lg transition-shadow duration-300 text-center flex flex-col h-full">
                <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <IconComponent className="h-8 w-8 text-green-600" />
                </div>
                <div className="flex-grow">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{way.title}</h3>
                  <p className="text-gray-600 mb-4">{way.description}</p>
                </div>
                <div className="mt-auto">
                  <a href={way.action === 'Book Now' ? '/services' : way.action === 'Volunteer' ? '/mission' : '/contact'} className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors duration-200 w-full sm:w-auto">
                    {way.action}
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg p-8">
          <h3 className="text-2xl font-bold mb-4">Ready to Make a Difference?</h3>
          <p className="text-lg mb-6">
            Join us in creating a more inclusive world through travel and social impact.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="bg-white text-green-600 hover:bg-gray-100 font-bold py-3 px-8 rounded-lg transition-colors duration-200">
              Get Involved
            </a>
            <a href="/mission" className="border-2 border-white hover:bg-white hover:text-green-600 font-bold py-3 px-8 rounded-lg transition-colors duration-200">
              Learn More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SupportSection;