import React, { useState } from 'react';
import { Plus, CheckSquare, Square, Trash2 } from 'lucide-react';
import type { GoalItem, MissionCategory } from '../types';

interface GoalsViewProps {
  goals: GoalItem[];
  onToggleMilestone: (goalId: string, milestoneId: string) => void;
  onAddGoal: (goal: GoalItem) => void;
  onDeleteGoal: (goalId: string) => void;
}

const CATEGORIES: MissionCategory[] = [
  'Education & Cyber Security',
  'Health & Fitness',
  'Promises to Myself',
  'Personal Development',
  'Spiritual Growth',
  'Hobbies',
  'Entertainment',
  'Life Goals',
];

export const GoalsView: React.FC<GoalsViewProps> = ({
  goals,
  onToggleMilestone,
  onAddGoal,
  onDeleteGoal,
}) => {
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<MissionCategory>('Education & Cyber Security');
  const [description, setDescription] = useState('');
  const [deadline, setDeadline] = useState('2027-12-31');
  const [milestoneText, setMilestoneText] = useState('');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const milestones = milestoneText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean)
      .map((t, idx) => ({ id: `m-${Date.now()}-${idx}`, title: t, completed: false }));

    onAddGoal({
      id: `goal-${Date.now()}`,
      category,
      title: title.trim(),
      description: description.trim(),
      deadline,
      milestones,
    });
    setTitle('');
    setDescription('');
    setMilestoneText('');
    setShowForm(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>2027 Vision & Goals</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Editable categories, measurable milestones, and deadlines across your entire year
          </p>
        </div>
        <button className="btn-primary" onClick={() => setShowForm((s) => !s)}>
          <Plus size={16} /> Add New Goal
        </button>
      </div>

      {showForm && (
        <form className="glass-card" style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 12 }} onSubmit={handleCreate}>
          <h3 style={{ fontSize: '1.2rem' }}>Create New 2027 Goal</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
            <input className="input-field" placeholder="Goal title..." value={title} onChange={(e) => setTitle(e.target.value)} required />
            <select className="input-field" value={category} onChange={(e) => setCategory(e.target.value as MissionCategory)}>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <input type="date" className="input-field" value={deadline} onChange={(e) => setDeadline(e.target.value)} />
          </div>
          <input className="input-field" placeholder="Short description..." value={description} onChange={(e) => setDescription(e.target.value)} />
          <textarea
            className="input-field"
            rows={3}
            placeholder="Milestones (one per line)..."
            value={milestoneText}
            onChange={(e) => setMilestoneText(e.target.value)}
          />
          <div style={{ display: 'flex', gap: 10 }}>
            <button type="submit" className="btn-primary">Save Goal</button>
            <button type="button" className="btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </form>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(330px, 1fr))', gap: 18 }}>
        {goals.map((g) => {
          const done = g.milestones.filter((m) => m.completed).length;
          const total = g.milestones.length;
          const pct = total === 0 ? 0 : Math.round((done / total) * 100);

          return (
            <div key={g.id} className="glass-card" style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                <div>
                  <span style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--accent-gold)' }}>
                    {g.category}
                  </span>
                  <h3 style={{ fontSize: '1.22rem', fontWeight: 600, marginTop: 2 }}>{g.title}</h3>
                </div>
                <button
                  className="btn-secondary"
                  style={{ padding: 6 }}
                  title="Delete goal"
                  onClick={() => onDeleteGoal(g.id)}
                >
                  <Trash2 size={14} />
                </button>
              </div>

              <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>{g.description}</p>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                <span>Deadline: {g.deadline}</span>
                <span>{pct}% complete</span>
              </div>

              <div style={{ height: 6, borderRadius: 999, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                <div style={{ width: `${pct}%`, height: '100%', background: 'linear-gradient(90deg, var(--accent-sunset), var(--accent-gold))', transition: 'width 0.3s ease' }} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 4 }}>
                {g.milestones.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => onToggleMilestone(g.id, m.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      background: 'transparent',
                      border: 'none',
                      textAlign: 'left',
                      cursor: 'pointer',
                      fontSize: '0.84rem',
                      color: m.completed ? 'var(--status-achieved)' : 'var(--text-primary)',
                      textDecoration: m.completed ? 'line-through' : 'none',
                      padding: '4px 0',
                    }}
                  >
                    {m.completed ? <CheckSquare size={16} /> : <Square size={16} />}
                    <span>{m.title}</span>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
