import React from 'react';

const CheckIcon: React.FC = () => (
    <svg className="w-5 h-5 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
    </svg>
);

interface PricingCardProps {
    plan: string;
    price: string;
    period: string;
    features: string[];
    isPopular?: boolean;
}

const PricingCard: React.FC<PricingCardProps> = ({ plan, price, period, features, isPopular }) => (
    <div className={`relative bg-white rounded-xl shadow-lg p-8 transition-transform duration-300 ${isPopular ? 'border-4 border-teal-500 transform scale-105' : 'border'}`}>
        {isPopular && (
            <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2">
                <span className="bg-teal-500 text-white text-sm font-semibold px-4 py-1 rounded-full uppercase">Le Plus Populaire</span>
            </div>
        )}
        <h3 className="text-2xl font-bold text-center mb-2">{plan}</h3>
        <p className="text-5xl font-extrabold text-center mb-2">${price}</p>
        <p className="text-gray-500 text-center mb-6">{period}</p>
        <ul className="space-y-4 mb-8">
            {features.map((feature, index) => (
                <li key={index} className="flex items-start">
                    <CheckIcon />
                    <span className="ml-3 text-gray-700">{feature}</span>
                </li>
            ))}
        </ul>
        <a href="#contact" className={`w-full block text-center font-bold py-3 px-6 rounded-full transition-colors duration-300 ${isPopular ? 'bg-teal-500 text-white hover:bg-teal-600' : 'bg-gray-100 text-teal-500 hover:bg-gray-200'}`}>
            Commencer
        </a>
    </div>
);


const Pricing: React.FC = () => {
  const plans = [
    {
      plan: 'Début',
      price: '199',
      period: 'par mois',
      features: ['Jusqu\'à 50 transactions', 'Rapports financiers trimestriels', 'Support par e-mail', 'Rapprochement bancaire']
    },
    {
      plan: 'Croissance',
      price: '349',
      period: 'par mois',
      features: ['Jusqu\'à 150 transactions', 'Rapports financiers mensuels', 'Support prioritaire (e-mail & chat)', 'Conseils en planification fiscale'],
      isPopular: true
    },
    {
      plan: 'Échelle',
      price: '599',
      period: 'par mois',
      features: ['Transactions illimitées', 'Rapports financiers hebdomadaires', 'Gestionnaire de compte dédié', 'Services de paie complets']
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Tarification Simple et Transparente</h2>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">Choisissez une formule qui vous convient. Sans frais cachés, jamais.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto items-center">
          {plans.map((p, i) => <PricingCard key={i} {...p} />)}
        </div>
      </div>
    </section>
  );
};

export default Pricing;