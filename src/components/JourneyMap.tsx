import React, { useState } from 'react';
import { Phase, RowDef, CellType } from '../data/pdtaJourney';
import * as LucideIcons from 'lucide-react';

const COL_WIDTH = 320;
const ROW_HEADER_WIDTH = 220;

const Icon = ({ name, className }: { name: string, className?: string }) => {
  const LucideIcon = (LucideIcons as any)[name] || LucideIcons.HelpCircle;
  return <LucideIcon className={className} />;
};

const EditableCell = ({ value, type, row, onChange }: { value: any, type: CellType, row: RowDef, onChange: (val: any) => void }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tempValue, setTempValue] = useState('');

  const startEdit = () => {
    if (type === 'list' || type === 'tags') {
      setTempValue((value || []).join('\n'));
    } else if (type === 'text') {
      setTempValue(value || '');
    }
    setIsEditing(true);
  };

  const saveEdit = () => {
    setIsEditing(false);
    if (type === 'list' || type === 'tags') {
      onChange(tempValue.split('\n').map(s => s.trim()).filter(Boolean));
    } else if (type === 'text') {
      onChange(tempValue.trim());
    }
  };

  if (type === 'sentiment') {
    const emojis = ['😡', '😟', '😐', '🙂', '🤩'];
    const currentVal = typeof value === 'number' ? value : 3;
    return (
      <div className="flex justify-center items-center h-full w-full">
        <div className="flex gap-1 bg-white rounded-full shadow-sm border border-slate-200 p-1 z-10 relative">
          {emojis.map((emoji, idx) => (
            <button
              key={idx}
              onClick={() => onChange(idx + 1)}
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xl transition-transform hover:scale-110 ${currentVal === idx + 1 ? 'bg-slate-100 ring-2 ring-blue-400' : 'opacity-50 hover:opacity-100'}`}
              title={`Voto: ${idx + 1}`}
            >
              {emoji}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (isEditing) {
    return (
      <textarea
        autoFocus
        className="w-full h-full min-h-[100px] p-2 text-sm border-2 border-blue-400 rounded-md focus:outline-none resize-y relative z-20"
        value={tempValue}
        onChange={e => setTempValue(e.target.value)}
        onBlur={saveEdit}
        onKeyDown={e => {
          if (e.key === 'Escape') setIsEditing(false);
        }}
      />
    );
  }

  return (
    <div onClick={startEdit} className="w-full h-full min-h-[80px] cursor-text group relative">
      <div className="absolute -inset-2 border-2 border-transparent group-hover:border-blue-200 rounded-md pointer-events-none transition-colors" />
      <div className="relative z-10">
        {type === 'text' && <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">{value}</p>}
        {type === 'list' && (
          <ul className="space-y-2">
            {(value || []).map((item: string, i: number) => (
              <li key={i} className="flex items-start text-sm text-slate-700">
                {row.id === 'gains' ? <LucideIcons.CheckCircle2 className="w-4 h-4 text-emerald-500 mr-2 shrink-0 mt-0.5"/> :
                 row.id === 'painPoints' ? <LucideIcons.XCircle className="w-4 h-4 text-rose-500 mr-2 shrink-0 mt-0.5"/> :
                 row.id === 'kpis' ? <LucideIcons.ChevronRight className="w-4 h-4 text-purple-400 mr-1 shrink-0 mt-0.5"/> :
                 <span className={`w-1.5 h-1.5 rounded-full bg-slate-400 mt-1.5 mr-2 shrink-0`}></span>}
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
        {type === 'tags' && (
          <div className="flex flex-wrap gap-1.5">
            {(value || []).map((item: string, i: number) => (
              <span key={i} className={`px-2.5 py-1 ${row.bgClass} ${row.colorClass} text-xs font-medium rounded-full border border-current opacity-80`}>
                {item}
              </span>
            ))}
          </div>
        )}
        {(!value || value.length === 0) && (
          <span className="text-slate-300 text-sm italic">Clicca per modificare...</span>
        )}
      </div>
    </div>
  );
};

export default function JourneyMap({ phases, setPhases, rows, setRows }: { phases: Phase[], setPhases: (p: Phase[]) => void, rows: RowDef[], setRows: (r: RowDef[]) => void }) {
  const [isAddingRow, setIsAddingRow] = useState(false);
  const [newRowData, setNewRowData] = useState({ label: '', type: 'text' as CellType });

  const addPhase = (index: number) => {
    const newPhase: Phase = { id: Date.now().toString(), title: 'Nuova Fase' };
    rows.forEach(r => {
      newPhase[r.id] = r.type === 'sentiment' ? 3 : (r.type === 'text' ? '' : []);
    });
    const newPhases = [...phases];
    newPhases.splice(index + 1, 0, newPhase);
    setPhases(newPhases);
  };

  const removePhase = (id: string) => {
    setPhases(phases.filter(p => p.id !== id));
  };

  const movePhase = (index: number, direction: 'left' | 'right') => {
    if (direction === 'left' && index > 0) {
      const newPhases = [...phases];
      [newPhases[index - 1], newPhases[index]] = [newPhases[index], newPhases[index - 1]];
      setPhases(newPhases);
    } else if (direction === 'right' && index < phases.length - 1) {
      const newPhases = [...phases];
      [newPhases[index], newPhases[index + 1]] = [newPhases[index + 1], newPhases[index]];
      setPhases(newPhases);
    }
  };

  const addRow = () => {
    if (!newRowData.label) return;
    const id = 'row_' + Date.now();
    const newRow: RowDef = {
      id,
      label: newRowData.label,
      type: newRowData.type,
      iconName: 'LayoutList',
      colorClass: 'text-slate-600',
      bgClass: 'bg-slate-100'
    };
    setRows([...rows, newRow]);
    setPhases(phases.map(p => ({
      ...p,
      [id]: newRow.type === 'sentiment' ? 3 : (newRow.type === 'text' ? '' : [])
    })));
    setIsAddingRow(false);
    setNewRowData({ label: '', type: 'text' });
  };

  const removeRow = (id: string) => {
    setRows(rows.filter(r => r.id !== id));
  };

  const moveRow = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index > 0) {
      const newRows = [...rows];
      [newRows[index - 1], newRows[index]] = [newRows[index], newRows[index - 1]];
      setRows(newRows);
    } else if (direction === 'down' && index < rows.length - 1) {
      const newRows = [...rows];
      [newRows[index], newRows[index + 1]] = [newRows[index + 1], newRows[index]];
      setRows(newRows);
    }
  };

  const updateCell = (phaseId: string, rowId: string, value: any) => {
    setPhases(phases.map(p => p.id === phaseId ? { ...p, [rowId]: value } : p));
  };

  const updatePhaseTitle = (phaseId: string, title: string) => {
    setPhases(phases.map(p => p.id === phaseId ? { ...p, title } : p));
  };

  const updateRowLabel = (rowId: string, label: string) => {
    setRows(rows.map(r => r.id === rowId ? { ...r, label } : r));
  };

  const getSentimentPoints = (rowId: string) => {
    const height = 120;
    const paddingY = 30;
    const availableHeight = height - paddingY * 2;
    return phases.map((p, i) => {
      const val = typeof p[rowId] === 'number' ? p[rowId] : 3;
      const normalized = (val - 1) / 4;
      const x = (i * COL_WIDTH) + (COL_WIDTH / 2);
      const y = height - paddingY - (normalized * availableHeight);
      return `${x},${y}`;
    }).join(' ');
  };

  return (
    <div className="w-full overflow-x-auto custom-scrollbar flex flex-col">
      <div
        className="grid relative"
        style={{
          gridTemplateColumns: `${ROW_HEADER_WIDTH}px repeat(${phases.length}, ${COL_WIDTH}px)`,
          width: 'max-content'
        }}
      >
        {/* Header Row */}
        <div className="sticky left-0 z-30 bg-white border-b-2 border-r border-slate-200 p-4 shadow-[4px_0_12px_-4px_rgba(0,0,0,0.1)] flex items-end">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Fasi del processo</span>
        </div>
        
        {phases.map((phase, index) => (
          <div key={phase.id} className="bg-slate-50 border-b-2 border-r border-slate-200 p-4 relative group">
            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1 bg-white shadow-sm rounded-md border border-slate-200 p-1 z-20">
              <button onClick={() => movePhase(index, 'left')} disabled={index === 0} className="p-1 hover:bg-slate-100 rounded disabled:opacity-30 text-slate-600" title="Sposta a sinistra"><LucideIcons.ChevronLeft size={14}/></button>
              <button onClick={() => movePhase(index, 'right')} disabled={index === phases.length - 1} className="p-1 hover:bg-slate-100 rounded disabled:opacity-30 text-slate-600" title="Sposta a destra"><LucideIcons.ChevronRight size={14}/></button>
              <button onClick={() => removePhase(phase.id)} className="p-1 hover:bg-red-100 text-red-600 rounded" title="Elimina colonna"><LucideIcons.Trash2 size={14}/></button>
              <button onClick={() => addPhase(index)} className="p-1 hover:bg-blue-100 text-blue-600 rounded" title="Aggiungi colonna a destra"><LucideIcons.Plus size={14}/></button>
            </div>
            <span className="text-xs font-bold text-slate-400 mb-1 block">Fase {index + 1}</span>
            <input
              className="text-base font-bold text-slate-800 leading-tight bg-transparent border-b border-transparent hover:border-slate-300 focus:border-blue-500 focus:outline-none w-full"
              value={phase.title}
              onChange={(e) => updatePhaseTitle(phase.id, e.target.value)}
            />
          </div>
        ))}

        {/* Data Rows */}
        {rows.map((row, rowIndex) => (
          <React.Fragment key={row.id}>
            {/* Row Header */}
            <div className="sticky left-0 z-20 bg-white border-b border-r border-slate-200 p-4 shadow-[4px_0_12px_-4px_rgba(0,0,0,0.1)] flex items-center group">
              <div className={`p-2 rounded-lg ${row.bgClass} mr-3 shrink-0`}>
                <Icon name={row.iconName} className={`w-5 h-5 ${row.colorClass}`} />
              </div>
              <input
                className="font-semibold text-slate-800 text-sm bg-transparent border-b border-transparent hover:border-slate-300 focus:border-blue-500 focus:outline-none w-full"
                value={row.label}
                onChange={(e) => updateRowLabel(row.id, e.target.value)}
              />
              <div className="opacity-0 group-hover:opacity-100 transition-opacity flex flex-col gap-1 ml-2 shrink-0 absolute right-2 bg-white shadow-sm rounded-md border border-slate-200 p-1">
                <div className="flex gap-1">
                  <button onClick={() => moveRow(rowIndex, 'up')} disabled={rowIndex === 0} className="p-1 hover:bg-slate-100 rounded disabled:opacity-30 text-slate-600"><LucideIcons.ChevronUp size={14}/></button>
                  <button onClick={() => moveRow(rowIndex, 'down')} disabled={rowIndex === rows.length - 1} className="p-1 hover:bg-slate-100 rounded disabled:opacity-30 text-slate-600"><LucideIcons.ChevronDown size={14}/></button>
                </div>
                <button onClick={() => removeRow(row.id)} className="p-1 hover:bg-red-100 text-red-600 rounded self-center w-full flex justify-center mt-1"><LucideIcons.Trash2 size={14}/></button>
              </div>
            </div>

            {/* Cells */}
            {phases.map((phase) => (
              <div key={`${phase.id}-${row.id}`} className="border-b border-r border-slate-200 p-4 bg-white relative" style={row.type === 'sentiment' ? { height: 120 } : {}}>
                <EditableCell
                  value={phase[row.id]}
                  type={row.type}
                  row={row}
                  onChange={(val) => updateCell(phase.id, row.id, val)}
                />
              </div>
            ))}
            
            {/* SVG Overlay for Sentiment */}
            {row.type === 'sentiment' && (
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  gridColumn: `2 / span ${phases.length}`,
                  gridRow: rowIndex + 2,
                  zIndex: 1
                }}
              >
                <svg className="w-full h-full">
                  <polyline points={getSentimentPoints(row.id)} fill="none" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Add Row Footer */}
      <div className="sticky left-0 p-4 border-t border-slate-200 bg-slate-50 flex items-center gap-4 w-full" style={{ width: 'max-content', minWidth: '100%' }}>
        {isAddingRow ? (
          <div className="flex items-center gap-3 bg-white p-3 rounded-lg shadow-sm border border-slate-200">
            <input
              autoFocus
              placeholder="Nome riga..."
              className="px-3 py-1.5 border border-slate-300 rounded-md text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              value={newRowData.label}
              onChange={e => setNewRowData({...newRowData, label: e.target.value})}
              onKeyDown={e => e.key === 'Enter' && addRow()}
            />
            <select
              className="px-3 py-1.5 border border-slate-300 rounded-md text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              value={newRowData.type}
              onChange={e => setNewRowData({...newRowData, type: e.target.value as CellType})}
            >
              <option value="text">Testo</option>
              <option value="list">Elenco puntato</option>
              <option value="tags">Tags (Selezione multipla)</option>
              <option value="sentiment">Sentiment (Emoji)</option>
            </select>
            <button onClick={addRow} className="px-4 py-1.5 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors">Aggiungi</button>
            <button onClick={() => setIsAddingRow(false)} className="px-4 py-1.5 bg-slate-100 text-slate-700 rounded-md text-sm font-medium hover:bg-slate-200 transition-colors">Annulla</button>
          </div>
        ) : (
          <button onClick={() => setIsAddingRow(true)} className="flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors bg-blue-50 px-4 py-2 rounded-lg hover:bg-blue-100">
            <LucideIcons.PlusCircle size={18} />
            Aggiungi Nuova Riga
          </button>
        )}
      </div>
    </div>
  );
}
