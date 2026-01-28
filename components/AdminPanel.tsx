
import React, { useState } from 'react';
import { WebsiteData, ResumeRequest, Experience, Skill } from '../types';
import { improveContent } from '../services/gemini';

interface AdminPanelProps {
  data: WebsiteData;
  requests: ResumeRequest[];
  onUpdate: (newData: WebsiteData) => void;
  onHandleRequest: (id: string, action: 'approved' | 'declined') => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ data, requests, onUpdate, onHandleRequest }) => {
  const [activeTab, setActiveTab] = useState<'content' | 'requests'>('content');
  const [isImproving, setIsImproving] = useState<string | null>(null);

  const handleFieldChange = (field: keyof WebsiteData, value: string) => {
    onUpdate({ ...data, [field]: value });
  };

  const handleImproveField = async (field: keyof WebsiteData) => {
    const originalText = data[field] as string;
    setIsImproving(field);
    const improved = await improveContent(originalText, field);
    handleFieldChange(field, improved);
    setIsImproving(null);
  };

  const updateExperience = (id: string, updates: Partial<Experience>) => {
    const newExps = data.experiences.map(e => e.id === id ? { ...e, ...updates } : e);
    onUpdate({ ...data, experiences: newExps });
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12 px-6">
      <div className="max-w-6xl mx-auto">
        <header className="mb-10 flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-bold text-slate-900">Admin Dashboard</h1>
            <p className="text-slate-500">Manage your portfolio content and resume access.</p>
          </div>
          <div className="flex bg-white rounded-xl p-1 shadow-sm border border-slate-200">
            <button 
              onClick={() => setActiveTab('content')}
              className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all ${
                activeTab === 'content' ? 'bg-primary text-white shadow-md' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Content Management
            </button>
            <button 
              onClick={() => setActiveTab('requests')}
              className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${
                activeTab === 'requests' ? 'bg-primary text-white shadow-md' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Resume Requests
              {requests.filter(r => r.status === 'pending').length > 0 && (
                <span className="bg-red-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                  {requests.filter(r => r.status === 'pending').length}
                </span>
              )}
            </button>
          </div>
        </header>

        {activeTab === 'content' ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Sections */}
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-bold">General Information</h3>
                  <div className="text-[10px] text-slate-400 font-mono">POWERED BY GEMINI</div>
                </div>
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Name</label>
                    <input 
                      type="text" 
                      value={data.name}
                      onChange={e => handleFieldChange('name', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 flex justify-between">
                      Professional Title
                      <button 
                        onClick={() => handleImproveField('title')}
                        disabled={isImproving === 'title'}
                        className="text-primary hover:underline"
                      >
                        {isImproving === 'title' ? 'Improving...' : 'Auto-Optimize'}
                      </button>
                    </label>
                    <input 
                      type="text" 
                      value={data.title}
                      onChange={e => handleFieldChange('title', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 flex justify-between">
                      Bio Statement
                      <button 
                         onClick={() => handleImproveField('bio')}
                         disabled={isImproving === 'bio'}
                         className="text-primary hover:underline"
                      >
                        {isImproving === 'bio' ? 'Improving...' : 'Auto-Optimize'}
                      </button>
                    </label>
                    <textarea 
                      rows={4}
                      value={data.bio}
                      onChange={e => handleFieldChange('bio', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white outline-none transition-all"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
                <h3 className="text-lg font-bold mb-6">Work Experience</h3>
                <div className="space-y-8">
                  {data.experiences.map((exp) => (
                    <div key={exp.id} className="p-6 border border-slate-100 rounded-xl bg-slate-50/50 space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Company</label>
                          <input 
                            value={exp.company}
                            onChange={e => updateExperience(exp.id, { company: e.target.value })}
                            className="w-full p-2 text-sm border-b border-slate-200 bg-transparent outline-none focus:border-primary"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Period</label>
                          <input 
                            value={exp.period}
                            onChange={e => updateExperience(exp.id, { period: e.target.value })}
                            className="w-full p-2 text-sm border-b border-slate-200 bg-transparent outline-none focus:border-primary"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Description</label>
                        <textarea 
                          rows={3}
                          value={exp.description}
                          onChange={e => updateExperience(exp.id, { description: e.target.value })}
                          className="w-full p-2 text-sm border-b border-slate-200 bg-transparent outline-none focus:border-primary resize-none"
                        />
                      </div>
                    </div>
                  ))}
                  <button className="w-full py-3 border-2 border-dashed border-slate-200 rounded-xl text-slate-400 hover:border-primary hover:text-primary transition-all text-sm font-medium">
                    + Add Experience
                  </button>
                </div>
              </div>
            </div>

            {/* Sidebar Stats */}
            <div className="space-y-8">
              <div className="bg-primary text-white p-8 rounded-2xl shadow-xl shadow-primary/20">
                <h3 className="font-bold mb-1">Visibility Status</h3>
                <p className="text-sm opacity-80 mb-6">Your profile is currently live and discoverable.</p>
                <div className="flex items-center gap-4">
                   <div className="w-12 h-6 bg-white/20 rounded-full relative cursor-pointer">
                      <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                   </div>
                   <span className="text-sm font-medium">Public</span>
                </div>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
                <h3 className="text-lg font-bold mb-4">Skills</h3>
                <div className="space-y-4">
                  {data.skills.map(skill => (
                    <div key={skill.id} className="flex items-center justify-between group">
                      <span className="text-sm text-slate-600">{skill.name}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono text-slate-400">{skill.level}%</span>
                        <div className="w-24 h-1 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-primary" style={{ width: `${skill.level}%` }}></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50">
                  <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Requester</th>
                  <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Date</th>
                  <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {requests.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="px-8 py-20 text-center text-slate-400">
                      No resume requests found.
                    </td>
                  </tr>
                ) : (
                  requests.map(request => (
                    <tr key={request.id} className="group hover:bg-slate-50 transition-colors">
                      <td className="px-8 py-6">
                        <div className="font-bold text-slate-900">{request.name}</div>
                        <div className="text-sm text-slate-500">{request.email}</div>
                      </td>
                      <td className="px-8 py-6 text-sm text-slate-500">
                        {new Date(request.timestamp).toLocaleDateString()}
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex justify-center items-center gap-3">
                          {request.status === 'pending' ? (
                            <>
                              <button 
                                onClick={() => onHandleRequest(request.id, 'approved')}
                                className="bg-primary hover:bg-[#02846d] text-white px-4 py-2 rounded-lg text-xs font-bold transition-all shadow-md shadow-primary/10"
                              >
                                Approve
                              </button>
                              <button 
                                onClick={() => onHandleRequest(request.id, 'declined')}
                                className="bg-white border border-slate-200 hover:border-red-500 hover:text-red-500 text-slate-500 px-4 py-2 rounded-lg text-xs font-bold transition-all"
                              >
                                Decline
                              </button>
                            </>
                          ) : (
                            <span className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest ${
                              request.status === 'approved' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                            }`}>
                              {request.status}
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
