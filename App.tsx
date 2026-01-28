
import React, { useState, useEffect } from 'react';
import { WebsiteData, ViewMode, ResumeRequest } from './types';
import { INITIAL_DATA } from './constants';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AdminPanel from './components/AdminPanel';
import DownloadModal from './components/DownloadModal';

const App: React.FC = () => {
  const [data, setData] = useState<WebsiteData>(() => {
    const saved = localStorage.getItem('portfolio_data');
    return saved ? JSON.parse(saved) : INITIAL_DATA;
  });

  const [requests, setRequests] = useState<ResumeRequest[]>(() => {
    const saved = localStorage.getItem('portfolio_requests');
    return saved ? JSON.parse(saved) : [];
  });

  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.VISITOR);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('portfolio_data', JSON.stringify(data));
  }, [data]);

  useEffect(() => {
    localStorage.setItem('portfolio_requests', JSON.stringify(requests));
  }, [requests]);

  const handleRequestDownload = (name: string, email: string) => {
    const newRequest: ResumeRequest = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      timestamp: Date.now(),
      status: 'pending'
    };
    setRequests([newRequest, ...requests]);
    // Note: In a real app, this would trigger an email via a backend API.
  };

  const handleProcessRequest = (id: string, action: 'approved' | 'declined') => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: action } : r));
    // In a real app, this would trigger a notification email to the requester.
  };

  return (
    <div className="relative selection:bg-primary/20 selection:text-primary">
      <Navbar 
        viewMode={viewMode} 
        onToggleView={() => setViewMode(v => v === ViewMode.ADMIN ? ViewMode.VISITOR : ViewMode.ADMIN)} 
        name={data.name} 
      />

      {viewMode === ViewMode.VISITOR ? (
        <main className="animate-in fade-in duration-700">
          <Hero 
            name={data.name} 
            title={data.title} 
            bio={data.bio} 
            onRequestDownload={() => setIsModalOpen(true)}
          />

          <section id="about" className="py-24 bg-slate-50/50">
            <div className="max-w-7xl mx-auto px-6">
              <div className="flex flex-col md:flex-row gap-12 items-center">
                <div className="flex-1 space-y-6">
                  <h2 className="text-3xl font-bold text-slate-900">About Me</h2>
                  <p className="text-slate-600 leading-relaxed text-lg italic">
                    "{data.about}"
                  </p>
                </div>
                <div className="flex-1 grid grid-cols-2 gap-6">
                   <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                      <div className="text-primary text-3xl font-bold mb-1">10+</div>
                      <div className="text-slate-500 text-sm font-medium">Years Experience</div>
                   </div>
                   <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                      <div className="text-primary text-3xl font-bold mb-1">50+</div>
                      <div className="text-slate-500 text-sm font-medium">Projects Led</div>
                   </div>
                   <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                      <div className="text-primary text-3xl font-bold mb-1">12</div>
                      <div className="text-slate-500 text-sm font-medium">Market Launches</div>
                   </div>
                   <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                      <div className="text-primary text-3xl font-bold mb-1">98%</div>
                      <div className="text-slate-500 text-sm font-medium">Client Satisfaction</div>
                   </div>
                </div>
              </div>
            </div>
          </section>

          <section id="experience" className="py-24">
            <div className="max-w-7xl mx-auto px-6">
              <h2 className="text-3xl font-bold text-slate-900 mb-12">Professional Experience</h2>
              <div className="space-y-12">
                {data.experiences.map((exp, idx) => (
                  <div key={exp.id} className="flex gap-8 group">
                    <div className="hidden md:flex flex-col items-center">
                      <div className="w-12 h-12 rounded-full border-2 border-primary flex items-center justify-center text-primary font-bold group-hover:bg-primary group-hover:text-white transition-all">
                        {idx + 1}
                      </div>
                      <div className="w-0.5 h-full bg-slate-100 mt-4"></div>
                    </div>
                    <div className="flex-1 pb-12">
                      <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-slate-900">{exp.role}</h3>
                          <p className="text-primary font-semibold">{exp.company}</p>
                        </div>
                        <span className="text-slate-400 font-mono text-sm mt-2 md:mt-0 px-3 py-1 bg-slate-50 rounded-full">
                          {exp.period}
                        </span>
                      </div>
                      <p className="text-slate-600 leading-relaxed max-w-3xl">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="skills" className="py-24 bg-slate-900 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 blur-[120px] rounded-full"></div>
            <div className="max-w-7xl mx-auto px-6 relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                  <h2 className="text-3xl font-bold mb-6">Expertise & Skills</h2>
                  <p className="text-slate-400 mb-10 leading-relaxed">
                    Over a decade of refining these core competencies to deliver high-impact results in every engagement.
                  </p>
                  <div className="space-y-6">
                    {data.skills.map(skill => (
                      <div key={skill.id} className="space-y-2">
                        <div className="flex justify-between items-end">
                          <span className="font-semibold">{skill.name}</span>
                          <span className="text-xs text-slate-500">{skill.level}% Mastery</span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-800 rounded-full">
                          <div className="h-full bg-primary rounded-full" style={{ width: `${skill.level}%` }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                   <div className="aspect-square bg-slate-800/50 rounded-3xl p-8 flex flex-col justify-end group cursor-default">
                      <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                      </div>
                      <h4 className="font-bold">Agile Ops</h4>
                   </div>
                   <div className="aspect-square bg-slate-800/50 rounded-3xl p-8 flex flex-col justify-end group cursor-default">
                      <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                      </div>
                      <h4 className="font-bold">Data Driven</h4>
                   </div>
                   <div className="aspect-square bg-slate-800/50 rounded-3xl p-8 flex flex-col justify-end group cursor-default">
                      <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                      </div>
                      <h4 className="font-bold">Team Scale</h4>
                   </div>
                   <div className="aspect-square bg-slate-800/50 rounded-3xl p-8 flex flex-col justify-end group cursor-default">
                      <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h1.5a2.5 2.5 0 012.5 2.5V17m-6 5v-1.5a1.5 1.5 0 011.5-1.5h.5a1.1 1.1 0 001.1-1.1V13" /></svg>
                      </div>
                      <h4 className="font-bold">Global Strategy</h4>
                   </div>
                </div>
              </div>
            </div>
          </section>

          <footer className="py-12 border-t border-slate-100">
             <div className="max-w-7xl mx-auto px-6 text-center">
                <p className="text-slate-400 text-sm">
                  © {new Date().getFullYear()} {data.name}. Developed as a modern professional portfolio.
                </p>
             </div>
          </footer>
        </main>
      ) : (
        <AdminPanel 
          data={data} 
          requests={requests} 
          onUpdate={setData} 
          onHandleRequest={handleProcessRequest}
        />
      )}

      <DownloadModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSubmit={handleRequestDownload}
      />
    </div>
  );
};

export default App;
