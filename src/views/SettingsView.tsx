import React from 'react';
import { Palette, Bell, Download, Upload } from 'lucide-react';
import type { ThemeMode, UserSettings } from '../types';

interface SettingsViewProps {
  theme: ThemeMode;
  settings: UserSettings;
  onChangeTheme: (t: ThemeMode) => void;
  onUpdateSettings: (patch: Partial<UserSettings>) => void;
  onExportData: () => void;
  onImportData: (jsonStr: string) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  theme,
  settings,
  onChangeTheme,
  onUpdateSettings,
  onExportData,
  onImportData,
}) => {
  const themes: { id: ThemeMode; name: string; desc: string }[] = [
    { id: 'sunset-dream', name: 'Sunset Dream', desc: 'Midnight navy, royal purple, champagne gold & sunset coral' },
    { id: 'midnight-galaxy', name: 'Midnight Galaxy', desc: 'Deep cosmic indigo, starlight gold & nebula violet' },
    { id: 'elegant-light', name: 'Elegant Light', desc: 'Warm alabaster, ivory glass & refined champagne gold' },
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onImportData(reader.result);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div>
        <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>Settings & Preferences</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Customize your theme, college schedule, smart reminders, and backup data
        </p>
      </div>

      {/* Theme Switcher */}
      <div className="glass-card" style={{ padding: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--accent-gold)', marginBottom: 14 }}>
          <Palette size={18} />
          <h3 style={{ fontSize: '1.2rem' }}>Theme Mode</h3>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
          {themes.map((t) => (
            <button
              key={t.id}
              onClick={() => onChangeTheme(t.id)}
              style={{
                padding: 16,
                borderRadius: 14,
                textAlign: 'left',
                cursor: 'pointer',
                border: theme === t.id ? '2px solid var(--accent-gold)' : '1px solid var(--border-glass)',
                background: theme === t.id ? 'rgba(232, 197, 135, 0.12)' : 'rgba(255,255,255,0.03)',
              }}
            >
              <div style={{ fontWeight: 600, fontSize: '1rem', marginBottom: 4 }}>{t.name}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{t.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Schedule & Profile */}
      <div className="glass-card" style={{ padding: 24, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14 }}>
        <div>
          <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Your Name</label>
          <input className="input-field" value={settings.name} onChange={(e) => onUpdateSettings({ name: e.target.value })} />
        </div>
        <div>
          <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>College Schedule</label>
          <input className="input-field" value={settings.collegeSchedule} onChange={(e) => onUpdateSettings({ collegeSchedule: e.target.value })} />
        </div>
        <div>
          <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Available Self-Study Hours / Day</label>
          <input
            type="number"
            className="input-field"
            value={settings.availableHoursPerDay}
            onChange={(e) => onUpdateSettings({ availableHoursPerDay: Number(e.target.value) })}
          />
        </div>
      </div>

      {/* Smart Alerts & Reminders */}
      <div className="glass-card" style={{ padding: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--accent-sunset)', marginBottom: 10 }}>
          <Bell size={18} />
          <h3 style={{ fontSize: '1.2rem' }}>Smart Alerts & Reminders</h3>
        </div>
        <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 14 }}>
          Note: Browser notifications only fire while the application tab is open or running in the background.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
          <div>
            <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Morning Briefing</label>
            <input
              type="time"
              className="input-field"
              value={settings.reminders.morningBriefing}
              onChange={(e) => onUpdateSettings({ reminders: { ...settings.reminders, morningBriefing: e.target.value } })}
            />
          </div>
          <div>
            <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Evening Pending Alert</label>
            <input
              type="time"
              className="input-field"
              value={settings.reminders.eveningAlert}
              onChange={(e) => onUpdateSettings({ reminders: { ...settings.reminders, eveningAlert: e.target.value } })}
            />
          </div>
          <div>
            <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Nightly Review</label>
            <input
              type="time"
              className="input-field"
              value={settings.reminders.nightlyReview}
              onChange={(e) => onUpdateSettings({ reminders: { ...settings.reminders, nightlyReview: e.target.value } })}
            />
          </div>
        </div>
      </div>

      {/* Data Management */}
      <div className="glass-card" style={{ padding: 24, display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h3 style={{ fontSize: '1.15rem' }}>Data Backup & Restore</h3>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Export or import your entire 2027 transformation history as JSON.</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn-secondary" onClick={onExportData}>
            <Download size={16} /> Export JSON
          </button>
          <label className="btn-secondary" style={{ cursor: 'pointer' }}>
            <Upload size={16} /> Import JSON
            <input type="file" accept=".json" style={{ display: 'none' }} onChange={handleFileUpload} />
          </label>
        </div>
      </div>
    </div>
  );
};
