/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import JourneyMap from './components/JourneyMap';
import { phases as initialPhases, initialRows, Phase, RowDef } from './data/pdtaJourney';
import { Save, Upload, Calendar, User, Tag } from 'lucide-react';

export default function App() {
  const [phases, setPhases] = useState<Phase[]>(initialPhases);
  const [rows, setRows] = useState<RowDef[]>(initialRows);
  const [metadata, setMetadata] = useState({
    name: 'User Journey Map',
    description: 'Gestione della redazione di PDTA (Percorsi Diagnostici Terapeutici Assistenziali)',
    targetUser: 'Team Qualità e Rischio Clinico',
    version: '1.0',
    date: new Date().toISOString().split('T')[0]
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSave = () => {
    const currentDate = new Date().toISOString().split('T')[0];
    const dataToSave = {
      metadata: { ...metadata, date: currentDate },
      phases,
      rows
    };
    const blob = new Blob([JSON.stringify(dataToSave, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${metadata.name.replace(/\s+/g, '_')}_v${metadata.version}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMetadata(prev => ({ ...prev, date: currentDate }));
  };

  const handleLoad = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        if (data.metadata && data.phases && data.rows) {
          setMetadata(data.metadata);
          setPhases(data.phases);
          setRows(data.rows);
        } else {
          alert('Formato file non valido');
        }
      } catch (err) {
        alert('Errore durante la lettura del file');
      }
    };
    reader.readAsText(file);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-900">
      <div className="max-w-[1600px] mx-auto">
        <header className="mb-8 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div className="flex-1 w-full">
              <input
                className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-2 w-full bg-transparent border-b-2 border-transparent hover:border-slate-200 focus:border-blue-500 focus:outline-none transition-colors"
                value={metadata.name}
                onChange={e => setMetadata({...metadata, name: e.target.value})}
                placeholder="Nome della Mappa"
              />
              <input
                className="text-lg text-slate-600 w-full bg-transparent border-b border-transparent hover:border-slate-200 focus:border-blue-500 focus:outline-none transition-colors"
                value={metadata.description}
                onChange={e => setMetadata({...metadata, description: e.target.value})}
                placeholder="Descrizione"
              />
            </div>
            <div className="flex gap-3 shrink-0">
              <input
                type="file"
                accept=".json"
                className="hidden"
                ref={fileInputRef}
                onChange={handleLoad}
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium shadow-sm"
              >
                <Upload size={18} />
                Carica
              </button>
              <button
                onClick={handleSave}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-sm"
              >
                <Save size={18} />
                Salva
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-6 pt-4 border-t border-slate-100">
            <div className="flex items-center gap-2 text-sm">
              <User size={16} className="text-slate-400" />
              <span className="text-slate-500 font-medium">Utente:</span>
              <input
                className="font-semibold text-slate-700 bg-transparent border-b border-transparent hover:border-slate-200 focus:border-blue-500 focus:outline-none"
                value={metadata.targetUser}
                onChange={e => setMetadata({...metadata, targetUser: e.target.value})}
                placeholder="Utente di riferimento"
              />
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Tag size={16} className="text-slate-400" />
              <span className="text-slate-500 font-medium">Versione:</span>
              <input
                className="font-semibold text-slate-700 bg-transparent border-b border-transparent hover:border-slate-200 focus:border-blue-500 focus:outline-none w-16"
                value={metadata.version}
                onChange={e => setMetadata({...metadata, version: e.target.value})}
                placeholder="1.0"
              />
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Calendar size={16} className="text-slate-400" />
              <span className="text-slate-500 font-medium">Data:</span>
              <span className="font-semibold text-slate-700">{metadata.date}</span>
            </div>
          </div>
        </header>

        <main className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          <JourneyMap phases={phases} setPhases={setPhases} rows={rows} setRows={setRows} />
        </main>
      </div>
    </div>
  );
}
