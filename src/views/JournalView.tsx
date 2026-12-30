import React, { useState } from 'react';
import { BookOpen, Search } from 'lucide-react';
import type { DayRecord, JournalEntry } from '../types';

interface JournalViewProps {
  day: DayRecord;
  days: Record<string, DayRecord>;
  onUpdateJournal: (patch: Partial<JournalEntry>) => void;
  onSelectDate: (date: string) => void;
}

const MOODS: JournalEntry['mood'][] = ['Energized', 'Calm', 'Focused', 'Tired', 'Stressed', 'Grateful'];

export const JournalView: React.FC<JournalViewProps> = ({
  day,
  days,
  onUpdateJournal,
  onSelectDate,
}) => {
  const [search, setSearch] = useState('');
  const j = day.journal;

  const matchingEntries = Object.values(days)
    .filter((d) => {
      if (!search.trim()) return false;
      const q = search.toLowerCase();
      return (
        d.journal.notes.toLowerCase().includes(q) ||
        d.journal.successes.toLowerCase().includes(q) ||
        d.journal.gratitude.toLowerCase().includes(q) ||
        d.date.includes(q)
      );
    })
    .slice(0, 6);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>Personal Journal</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            {day.date} · Distraction-free reflection · Auto-saved
          </p>
        </div>
        <div style={{ position: 'relative', minWidth: 240 }}>
          <Search size={15} style={{ position: 'absolute', left: 12, top: 13, color: 'var(--text-muted)' }} />
          <input
            className="input-field"
            style={{ paddingLeft: 36 }}
            placeholder="Search past entries..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {matchingEntries.length > 0 && (
        <div className="glass-card" style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ fontSize: '0.82rem', color: 'var(--accent-gold)', fontWeight: 600 }}>Search Results</div>
          {matchingEntries.map((d) => (
            <button
              key={d.date}
              className="btn-secondary"
              style={{ justifyContent: 'flex-start', textAlign: 'left' }}
              onClick={() => {
                onSelectDate(d.date);
                setSearch('');
              }}
            >
              <strong>{d.date}:</strong> {d.journal.notes.slice(0, 80) || d.journal.successes.slice(0, 80) || 'Open entry'}
            </button>
          ))}
        </div>
      )}

      <div className="glass-card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18, alignItems: 'center' }}>
          <div>
            <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Mood</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {MOODS.map((m) => (
                <button
                  key={m}
                  className={j.mood === m ? 'btn-primary' : 'btn-secondary'}
                  style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                  onClick={() => onUpdateJournal({ mood: m })}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div style={{ minWidth: 180 }}>
            <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>
              Energy Level: <strong>{j.energy}/10</strong>
            </label>
            <input
              type="range"
              min={1}
              max={10}
              value={j.energy}
              onChange={(e) => onUpdateJournal({ energy: Number(e.target.value) })}
              style={{ width: '100%' }}
            />
          </div>
        </div>

        <div>
          <label style={{ fontSize: '0.82rem', color: 'var(--accent-gold)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
            <BookOpen size={14} /> Daily Notes & Reflections
          </label>
          <textarea
            className="input-field"
            rows={4}
            placeholder="Write freely about your day..."
            value={j.notes}
            onChange={(e) => onUpdateJournal({ notes: e.target.value })}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14 }}>
          <div>
            <label style={{ fontSize: '0.78rem', color: 'var(--status-achieved)', display: 'block', marginBottom: 4 }}>Today’s Successes</label>
            <textarea className="input-field" rows={3} value={j.successes} onChange={(e) => onUpdateJournal({ successes: e.target.value })} />
          </div>
          <div>
            <label style={{ fontSize: '0.78rem', color: 'var(--status-missed)', display: 'block', marginBottom: 4 }}>Mistakes & Reasons for Missed Goals</label>
            <textarea className="input-field" rows={3} value={j.missedReasons} onChange={(e) => onUpdateJournal({ missedReasons: e.target.value })} />
          </div>
          <div>
            <label style={{ fontSize: '0.78rem', color: 'var(--accent-gold)', display: 'block', marginBottom: 4 }}>Gratitude</label>
            <textarea className="input-field" rows={3} value={j.gratitude} onChange={(e) => onUpdateJournal({ gratitude: e.target.value })} />
          </div>
          <div>
            <label style={{ fontSize: '0.78rem', color: 'var(--accent-sunset)', display: 'block', marginBottom: 4 }}>Tomorrow’s Improvements</label>
            <textarea className="input-field" rows={3} value={j.tomorrowImprovements} onChange={(e) => onUpdateJournal({ tomorrowImprovements: e.target.value })} />
          </div>
        </div>
      </div>
    </div>
  );
};
