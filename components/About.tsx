import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <img 
              src="https://picsum.photos/seed/office/600/400" 
              alt="Notre équipe au travail" 
              className="rounded-xl shadow-2xl w-full"
            />
          </div>
          <div className="md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Jeunes, Motivés et à Votre Service</h2>
            <p className="text-gray-600 mb-4 text-lg">
              EcoComptable.ca a été fondé avec une mission simple : fournir aux PME et startups des services de comptabilité de premier ordre sans le prix des grandes entreprises. Nous sommes une nouvelle génération d'experts-comptables qui croient en l'utilisation de la technologie pour offrir des services financiers efficaces, précis et abordables.
            </p>
            <p className="text-gray-600 mb-6 text-lg">
              Nous ne sommes pas le cabinet comptable guindé typique. Nous sommes vos partenaires de croissance, dédiés à vous aider à comprendre vos chiffres et à atteindre vos objectifs commerciaux.
            </p>
            <a href="#contact" className="bg-teal-500 text-white font-bold py-3 px-8 rounded-full hover:bg-teal-600 transition-all duration-300 transform hover:scale-105">
                Rencontrez l'Équipe
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;