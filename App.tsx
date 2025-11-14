
import React from 'react';
import Layout from './components/Layout';
import FOIAGenerator from './components/FOIAGenerator';
import SeoArticle from './utils/SeoArticle';

const App: React.FC = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 md:py-12">
        <header className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Freedom of Information Act (FOIA)
          </h1>
          <p className="mt-2 text-lg md:text-xl text-gray-300">
            Formal Request Letter Generator
          </p>
        </header>
        
        <main className="max-w-5xl mx-auto">
          <FOIAGenerator />
          <div className="my-16 md:my-24"></div>
          <SeoArticle />
        </main>
      </div>
    </Layout>
  );
};

export default App;
