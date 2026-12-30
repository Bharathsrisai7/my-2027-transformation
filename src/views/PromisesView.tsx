import React, { useState } from 'react';
import { ShieldCheck, CheckSquare, Square, Plus } from 'lucide-react';
import type { DayRecord } from '../types';

interface PromisesViewProps {
  day: DayRecord;
  promisesList: string[];
  onTogglePromise: (promiseText: string) => void;
  onUpdatePromiseNotes: (notes: string) => void;
  onAddPromise: (promiseText: string) => void;
}

export const PromisesView: React.FC<PromisesViewProps> = ({
  day,
  promisesList,
  onTogglePromise,
  onUpdatePromiseNotes,
  onAddPromise,
}) => {
  const [newPromise, setNewPromise] = useState('');

  const keptCount = promisesList.filter((p) => day.promises[p]).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div>
        <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>Promises to Myself</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          {day.date} · {keptCount} of {promisesList.length} personal commitments kept today
        </p>
      </div>

      <div className="glass-card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--accent-gold)', marginBottom: 4 }}>
          <ShieldCheck size={20} />
          <h3 style={{ fontSize: '1.2rem' }}>Daily Integrity Checklist</h3>
        </div>

        {promisesList.map((p) => {
          const checked = !!day.promises[p];
          return (
            <button
              key={p}
              onClick={() => onTogglePromise(p)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '12px 14px',
                borderRadius: 12,
                border: '1px solid var(--border-glass)',
                background: checked ? 'var(--status-achieved-bg)' : 'rgba(255,255,255,0.03)',
                color: checked ? 'var(--status-achieved)' : 'var(--text-primary)',
                cursor: 'pointer',
                textAlign: 'left',
                fontSize: '0.95rem',
                fontWeight: 500,
              }}
            >
              {checked ? <CheckSquare size={18} /> : <Square size={18} />}
              <span>{p}</span>
            </button>
          );
        })}

        <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
          <input
            className="input-field"
            placeholder="Add a new personal promise..."
            value={newPromise}
            onChange={(e) => setNewPromise(e.target.value)}
          />
          <button
            className="btn-secondary"
            onClick={() => {
              if (newPromise.trim()) {
                onAddPromise(newPromise.trim());
                setNewPromise('');
              }
            }}
          >
            <Plus size={16} /> Add
          </button>
        </div>
      </div>

      <div className="glass-card" style={{ padding: 24 }}>
        <h3 style={{ fontSize: '1.15rem', marginBottom: 10 }}>Accountability Reflection</h3>
        <textarea
          className="input-field"
          rows={3}
          placeholder="If any promise was broken today, record why honestly and how you will protect it tomorrow..."
          value={day.promiseNotes}
          onChange={(e) => onUpdatePromiseNotes(e.target.value)}
        />
      </div>
    </div>
  );
};
