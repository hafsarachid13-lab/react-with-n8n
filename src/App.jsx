// src/App.jsx
import React, { useState } from 'react';

const App = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const jobs = [
    {
      id: 1,
      title: "Développeur Full Stack",
      company: "RED TIC",
      location: "Casablanca, Casablanca-Settat, Morocco",
      description: "Recherche développeur full stack pour rejoindre notre équipe dynamique."
    },
    {
      id: 2,
      title: "Développeur Fullstack Java/Angular",
      company: "Collective.work",
      location: "Casablanca, Casablanca-Settat, Morocco",
      description: "Créez des applications modernes avec Java et Angular. Expérience exigée."
    },
    {
      id: 3,
      title: "FULL STACK JS/TS Developer",
      company: "RED TIC",
      location: "Casablanca, Casablanca-Settat, Morocco",
      description: "Développez des applications web performantes avec JavaScript/TypeScript."
    },
    {
      id: 4,
      title: "Full Stack Developer",
      company: "The Flex",
      location: "Rabat, Rabat-Salé-Kénitra, Morocco",
      description: "Travaillez sur des projets innovants avec une équipe agile et motivée."
    },
    {
      id: 5,
      title: "Full Stack Developer",
      company: "The Flex",
      location: "Rabat, Rabat-Salé-Kénitra, Morocco",
      description: "Intégrez une startup en croissance avec des technologies modernes."
    },
    {
      id: 6,
      title: "Développeur Full Stack Node JS/Vuj Js_ Hybride",
      company: "SQLI",
      location: "Casablanca, Casablanca-Settat, Morocco",
      description: "Maîtrise de Node.js et Vue.js requise. Mission hybride (remote + présentiel)."
    }
  ];

  const filteredJobs = jobs.filter(job =>
    job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.company.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Recherche :", searchQuery);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-12 px-4">
        <h1 className="text-4xl font-bold mb-2">Trouvez votre emploi idéal</h1>
        <p className="text-lg opacity-90 mb-6">
          Des milliers d'opportunités vous attendent. Commencez votre recherche maintenant.
        </p>

        <form onSubmit={handleSearch} className="bg-white rounded-xl shadow-md p-4 flex gap-2 items-center max-w-4xl mx-auto">
          <input
            type="text"
            placeholder="Rechercher un emploi, un titre de poste..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 font-medium hover:bg-blue-700 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24">
              <path d="M15.5 14h-.79l-.28-.28C18.03 10.07 18.03 4.5 14.4 0.87 10.77-2.76 4.5 0.87 0.87 4.5S-2.76 18.03 0.87 21.66c3.63 3.63 9.9 3.63 13.53 0C18.03 18.03 18.03 12.77 15.5 14zm-5.5 0C7.79 14 6 12.21 6 10s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z"/>
            </svg>
            Rechercher
          </button>
        </form>
      </section>

      {/* Jobs Section */}
      <div className="container mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold mb-2">Offres d'emploi récentes</h2>
        <p className="text-gray-600 mb-6">6 offres disponibles</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredJobs.map((job) => (
            <div key={job.id} className="bg-white rounded-xl shadow-md p-5 border border-gray-200 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold mb-2">{job.title}</h3>
              <p className="text-sm text-gray-600 mb-3">
                {job.company} • {job.location}
              </p>
              <p className="text-gray-700 mb-4 text-sm leading-relaxed">
                {job.description}
              </p>
              <div className="flex gap-2">
                <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium hover:bg-gray-200">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24">
                    <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.67 0-8-1.34-8-6s5.33-6 8-6 8 1.34 8 6-5.33 6-8 6zm0-9.5c2.5 0 4.71 1.28 5.31 3H6.69c.6-1.72 2.81-3 5.31-3z"/>
                  </svg>
                  View Details
                </button>
                <button className="bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium hover:bg-blue-600">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24">
                    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
                  </svg>
                  Send Email
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;