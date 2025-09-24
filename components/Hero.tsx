import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative bg-white pt-20 pb-24 md:pt-32 md:pb-32">
        <div className="absolute inset-0 bg-grid-teal-500/[0.05] bg-[bottom_1px_center] [mask-image:linear-gradient(to_bottom,transparent,white)]"></div>
        <div className="container mx-auto px-6 text-center relative z-10">
            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-4">
                Comptabilité Moderne.
                <br />
                <span className="text-teal-500">Prix Imbattables.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8">
                Nous gérons les chiffres pour que vous puissiez vous concentrer sur ce que vous faites de mieux : développer votre entreprise. Sans stress, abordable et toujours précis.
            </p>
            <div className="flex justify-center space-x-4">
                <a href="#pricing" className="bg-teal-500 text-white font-bold py-3 px-8 rounded-full hover:bg-teal-600 transition-all duration-300 transform hover:scale-105 shadow-lg">
                    Voir Nos Formules
                </a>
                <a href="#contact" className="bg-white text-teal-500 font-bold py-3 px-8 rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg border border-teal-200">
                    Nous Contacter
                </a>
            </div>
        </div>
    </section>
  );
};

export default Hero;