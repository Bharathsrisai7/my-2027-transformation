import React from 'react';
import { Sparkles, Heart } from 'lucide-react';
import { DAILY_QUOTES, getQuoteForDate } from '../engine';
import { MotivationLotusIllustration } from '../components/CategoryAnimations';

interface MotivationViewProps {
  selectedDate: string;
}

const AMBITIONS = [
  { title: 'Cyber Security Mastery', tag: 'B.Tech & Placements' },
  { title: 'Dream Physique & Energy', tag: 'Health & Fitness' },
  { title: 'Inner Peace & Gita Wisdom', tag: 'Spirituality' },
  { title: 'Make Parents Proud', tag: 'Life Purpose' },
  { title: 'Dance, Shuttle & Music', tag: 'Joy & Hobbies' },
  { title: 'Financial & Personal Freedom', tag: '2027 Vision' },
];

export const MotivationView: React.FC<MotivationViewProps> = ({ selectedDate }) => {
  const quote = getQuoteForDate(selectedDate);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div className="glass-card" style={{ padding: 32, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 14 }}>
        <MotivationLotusIllustration size={100} />
        <span style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent-gold)' }}>
          Daily Motivation
        </span>
        <h2 style={{ fontSize: 'clamp(1.4rem, 2.5vw, 2rem)', fontWeight: 600, maxWidth: 640 }}>
          “{quote}”
        </h2>
      </div>

      <div>
        <h3 style={{ fontSize: '1.25rem', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
          <Sparkles size={18} color="var(--accent-gold)" /> 2027 Vision Board
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          {AMBITIONS.map((a) => (
            <div key={a.title} className="glass-card" style={{ padding: 18 }}>
              <span style={{ fontSize: '0.72rem', color: 'var(--accent-coral)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                {a.tag}
              </span>
              <div style={{ fontSize: '1.05rem', fontWeight: 600, marginTop: 4 }}>{a.title}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card" style={{ padding: 22 }}>
        <h3 style={{ fontSize: '1.15rem', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
          <Heart size={16} color="var(--accent-coral)" /> Favourite Quotes
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {DAILY_QUOTES.slice(0, 4).map((q, i) => (
            <div key={i} style={{ padding: '10px 14px', borderRadius: 12, background: 'rgba(255,255,255,0.03)', fontSize: '0.88rem', fontStyle: 'italic', color: 'var(--text-secondary)' }}>
              “{q}”
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
