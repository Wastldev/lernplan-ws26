import React, { useState } from 'react';
import { X, KeyRound, ShieldCheck, Trash2, ExternalLink, Check } from 'lucide-react';
import { getGeminiApiKey, saveGeminiApiKey } from '../utils/gemini';

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
  onApiKeyChange: (newKey: string) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  open,
  onClose,
  onApiKeyChange,
}) => {
  const [apiKey, setApiKey] = useState(() => getGeminiApiKey());
  const [savedNotice, setSavedNotice] = useState(false);

  if (!open) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    saveGeminiApiKey(apiKey);
    onApiKeyChange(apiKey.trim());
    setSavedNotice(true);
    setTimeout(() => {
      setSavedNotice(false);
      onClose();
    }, 800);
  };

  const handleClear = () => {
    setApiKey('');
    saveGeminiApiKey('');
    onApiKeyChange('');
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card settings-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-row">
            <KeyRound size={18} className="text-accent" />
            <h3>Einstellungen &amp; KI-Tutor</h3>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Schließen">
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSave} className="settings-form">
          <label className="settings-label" htmlFor="gemini-key-input">
            Google Gemini API-Key (<code>gemini-3.5-flash-lite</code>)
          </label>
          <input
            id="gemini-key-input"
            type="password"
            className="settings-input"
            placeholder="AIzaSy... oder AQ...."
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            autoComplete="off"
          />

          <div className="security-note">
            <ShieldCheck size={16} className="text-green" />
            <span>
              Dein API-Key wird <strong>ausschließlich lokal</strong> im{' '}
              <code>LocalStorage</code> deines Browsers gespeichert und niemals in das
              GitHub-Repository oder an Dritte übertragen.
            </span>
          </div>

          <a
            href="https://aistudio.google.com/apikey"
            target="_blank"
            rel="noreferrer"
            className="settings-link"
          >
            <ExternalLink size={14} /> Kostenlosen Gemini API-Key in Google AI Studio erstellen
          </a>

          <div className="settings-actions">
            {apiKey && (
              <button
                type="button"
                className="btn-ghost danger-text"
                onClick={handleClear}
              >
                <Trash2 size={14} /> Key entfernen
              </button>
            )}
            <div style={{ flex: 1 }} />
            <button type="button" className="btn-secondary" onClick={onClose}>
              Abbrechen
            </button>
            <button type="submit" className="btn-primary">
              {savedNotice ? (
                <>
                  <Check size={15} /> Gespeichert!
                </>
              ) : (
                'Speichern'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
