import React from 'react';
import { BookIcon } from './icons/BookIcon';
import { TaxIcon } from './icons/TaxIcon';
import { ChartIcon } from './icons/ChartIcon';
import { PayrollIcon } from './icons/PayrollIcon';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description }) => (
  <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-2">
    <div className="flex items-center justify-center h-16 w-16 mb-6 rounded-full bg-teal-100 text-teal-500">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-gray-800 mb-3">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

const Services: React.FC = () => {
  const services = [
    {
      icon: <BookIcon />,
      title: 'Comptabilité Complète',
      description: 'De la saisie des données aux états financiers, nous gérons vos livres avec un soin méticuleux et une grande précision.'
    },
    {
      icon: <TaxIcon />,
      title: 'Préparation & Planification Fiscale',
      description: 'Restez en conformité et minimisez votre charge fiscale grâce à nos services experts de préparation et de planification stratégique.'
    },
    {
      icon: <PayrollIcon />,
      title: 'Gestion de la Paie',
      description: 'Assurez-vous que votre équipe est payée avec précision et à temps, à chaque fois. Nous gérons toutes les complexités de la paie pour vous.'
    },
    {
      icon: <ChartIcon />,
      title: 'Rapports Financiers',
      description: 'Obtenez des informations précieuses sur votre entreprise grâce à des rapports financiers clairs, concis et exploitables.'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Nos Services</h2>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">Tout ce dont vous avez besoin pour garder vos finances en parfait ordre.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;