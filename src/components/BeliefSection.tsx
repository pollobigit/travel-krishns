import React from 'react';
import { Star, Users, Plane, Heart } from 'lucide-react';

const BeliefSection = () => {
  const goals = [
    {
      icon: Users,
      title: 'Disabled persons feel included',
      description: 'Creating an inclusive environment for everyone'
    },
    {
      icon: Plane,
      title: 'Travel is accessible',
      description: 'Making travel opportunities available to all'
    },
    {
      icon: Heart,
      title: 'Compassion and professionalism go hand in hand',
      description: 'Combining care with professional excellence'
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-blue-900 to-purple-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Belief</h2>
          <div className="w-24 h-1 bg-yellow-400 mx-auto mb-8"></div>
          
          <div className="max-w-4xl mx-auto">
            <p className="text-2xl md:text-3xl font-bold mb-6 text-yellow-300">
              Disability is not inability.
            </p>
            <p className="text-lg md:text-xl leading-relaxed mb-8">
              With the right support, care, and opportunities, every individual can live with confidence and respect.
            </p>
          </div>
        </div>

        <div className="mb-12">
          <h3 className="text-2xl font-bold text-center mb-8">Our goal is to build a society where:</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {goals.map((goal, index) => {
              const IconComponent = goal.icon;
              return (
                <div key={index} className="text-center">
                  <div className="bg-white bg-opacity-10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="h-10 w-10 text-yellow-300" />
                  </div>
                  <h4 className="text-xl font-semibold mb-3">{goal.title}</h4>
                  <p className="text-gray-300">{goal.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="text-center">
          <div className="bg-white bg-opacity-10 rounded-lg p-8 max-w-2xl mx-auto">
            <Star className="h-12 w-12 text-yellow-300 mx-auto mb-4" />
            <p className="text-lg italic">
              "Together, we can create a world where everyone has the opportunity to explore, 
              grow, and contribute to society with dignity and respect."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeliefSection;