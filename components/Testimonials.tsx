import React from 'react';

interface TestimonialCardProps {
  quote: string;
  name: string;
  title: string;
  imgSrc: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ quote, name, title, imgSrc }) => (
  <div className="bg-white p-8 rounded-xl shadow-lg">
    <p className="text-gray-600 mb-6 italic">"{quote}"</p>
    <div className="flex items-center">
      <img className="w-12 h-12 rounded-full mr-4 object-cover" src={imgSrc} alt={name} />
      <div>
        <p className="font-bold text-gray-800">{name}</p>
        <p className="text-sm text-gray-500">{title}</p>
      </div>
    </div>
  </div>
);

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      quote: "EcoComptable.ca a transformé notre gestion financière. Leur équipe est réactive, compétente, et les tarifs sont incroyablement justes. Hautement recommandé !",
      name: 'Sarah Dubois',
      title: 'Fondatrice, Le Coin Café',
      imgSrc: 'https://picsum.photos/seed/person1/100/100'
    },
    {
      quote: "En tant que startup, nous avions besoin d'une solution de comptabilité abordable qui puisse évoluer avec nous. Nous avons trouvé le partenaire idéal avec EcoComptable.ca.",
      name: 'Mike Chen',
      title: 'PDG, Techie Inc.',
      imgSrc: 'https://picsum.photos/seed/person2/100/100'
    },
    {
      quote: "La tranquillité d'esprit de savoir que nos comptes sont toujours exacts et à jour n'a pas de prix. Leurs rapports nous donnent la clarté nécessaire pour prendre des décisions éclairées.",
      name: 'Jessica Martin',
      title: 'Propriétaire, Fleurs Épanouies',
      imgSrc: 'https://picsum.photos/seed/person3/100/100'
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Ce Que Disent Nos Clients</h2>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">Nous sommes fiers d'aider les entreprises à prospérer. Voici ce qu'ils en pensent.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;