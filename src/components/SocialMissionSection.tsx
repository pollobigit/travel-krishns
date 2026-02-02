import React from 'react';
import { Heart, GraduationCap, Lightbulb, Users, TrendingUp, Target } from 'lucide-react';

const SocialMissionSection = () => {
  const initiatives = [
    {
      icon: Heart,
      title: 'Support & care for disabled persons',
      description: 'Providing comprehensive support and care services'
    },
    {
      icon: GraduationCap,
      title: 'Skill development & vocational training',
      description: 'Empowering through education and skill building programs'
    },
    {
      icon: Lightbulb,
      title: 'Awareness programs on disability inclusion',
      description: 'Creating awareness and promoting inclusive practices'
    },
    {
      icon: Users,
      title: 'Helping families access guidance and resources',
      description: 'Supporting families with information and resources'
    },
    {
      icon: TrendingUp,
      title: 'Promoting self-reliance and confidence',
      description: 'Building independence and self-confidence'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Social Mission</h2>
          <div className="w-24 h-1 bg-red-500 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Alongside travel services, we actively work for the empowerment and inclusion of disabled persons.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {initiatives.map((initiative, index) => {
            const IconComponent = initiative.icon;
            return (
              <div key={index} className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow duration-300">
                <div className="bg-red-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <IconComponent className="h-8 w-8 text-red-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{initiative.title}</h3>
                <p className="text-gray-600">{initiative.description}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-lg p-8 text-center">
          <Target className="h-12 w-12 text-red-600 mx-auto mb-4" />
          <p className="text-lg font-semibold text-gray-900 mb-2">
            A portion of our efforts, time, and resources is dedicated to social responsibility.
          </p>
          <p className="text-gray-600">
            We believe in creating a positive impact beyond just providing travel services.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SocialMissionSection;