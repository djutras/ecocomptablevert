import React from 'react';

const Contact: React.FC = () => {
  return (
    <footer id="contact" className="bg-gray-800 text-white py-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold mb-4">Prêt(e) à Commencer ?</h2>
            <p className="text-gray-300 mb-6 max-w-md">
              Parlons des besoins de votre entreprise. Remplissez le formulaire, et nous vous répondrons dans les 24 heures avec un devis gratuit et sans engagement.
            </p>
            <div className="space-y-4 text-gray-300">
                <p><strong>E-mail :</strong> contact@ecocomptable.ca</p>
                <p><strong>Téléphone :</strong> (555) 123-4567</p>
            </div>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <form>
              <div className="mb-4">
                <label htmlFor="name" className="block text-gray-700 font-medium mb-2">Nom Complet</label>
                <input type="text" id="name" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500" />
              </div>
              <div className="mb-4">
                <label htmlFor="email" className="block text-gray-700 font-medium mb-2">Adresse E-mail</label>
                <input type="email" id="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500" />
              </div>
              <div className="mb-6">
                <label htmlFor="message" className="block text-gray-700 font-medium mb-2">Comment pouvons-nous vous aider ?</label>
                <textarea id="message" rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"></textarea>
              </div>
              <button type="submit" className="w-full bg-teal-500 text-white font-bold py-3 px-6 rounded-full hover:bg-teal-600 transition-all duration-300 transform hover:scale-105">
                Envoyer le Message
              </button>
            </form>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-16 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} EcoComptable.ca. Tous Droits Réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Contact;