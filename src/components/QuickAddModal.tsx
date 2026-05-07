import { useState, useEffect, useRef } from 'react';
import { X, BookText, AlertTriangle, CheckSquare } from 'lucide-react';
import type { NoteTag, Priority } from '../types';

type ModalType = 'note' | 'alert' | 'task';

interface QuickAddModalProps {
  type: ModalType | null;
  onClose: () => void;
  onAddNote: (content: string, tag: NoteTag) => void;
  onAddAlert: (title: string, description: string, priority: Priority) => void;
  onAddTask: (title: string) => void;
}

const NOTE_TAGS: { value: NoteTag; label: string }[] = [
  { value: 'genel', label: 'Genel' },
  { value: 'personel', label: 'Personel' },
  { value: 'finans', label: 'Finans' },
  { value: 'tedarik', label: 'Tedarik' },
  { value: 'acil', label: 'Acil' },
];

const PRIORITIES: { value: Priority; label: string }[] = [
  { value: 'critical', label: 'Kritik' },
  { value: 'warning', label: 'Dikkat' },
  { value: 'info', label: 'Bilgi' },
];

export default function QuickAddModal({ type, onClose, onAddNote, onAddAlert, onAddTask }: QuickAddModalProps) {
  const [text, setText] = useState('');
  const [secondary, setSecondary] = useState('');
  const [noteTag, setNoteTag] = useState<NoteTag>('genel');
  const [priority, setPriority] = useState<Priority>('warning');
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);

  useEffect(() => {
    if (type) {
      setText('');
      setSecondary('');
      setNoteTag('genel');
      setPriority('warning');
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [type]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  if (!type) return null;

  const handleSubmit = () => {
    if (!text.trim()) return;
    if (type === 'note') onAddNote(text.trim(), noteTag);
    if (type === 'alert') onAddAlert(text.trim(), secondary.trim(), priority);
    if (type === 'task') onAddTask(text.trim());
    onClose();
  };

  const config = {
    note: { title: 'Hızlı Not Ekle', icon: <BookText size={16} className="text-caramel-400" />, placeholder: 'Not içeriği...' },
    alert: { title: 'Uyarı Ekle', icon: <AlertTriangle size={16} className="text-caramel-400" />, placeholder: 'Uyarı başlığı...' },
    task: { title: 'Görev Ekle', icon: <CheckSquare size={16} className="text-caramel-400" />, placeholder: 'Görev başlığı...' },
  }[type];

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-espresso-900 border border-espresso-700 rounded-2xl p-6 w-full max-w-md shadow-2xl">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            {config.icon}
            <span className="text-sm font-semibold text-cream-100">{config.title}</span>
          </div>
          <button onClick={onClose} className="text-espresso-500 hover:text-espresso-300 transition-colors">
            <X size={18} />
          </button>
        </div>

        <div className="space-y-3">
          {type === 'note' ? (
            <textarea
              ref={inputRef as React.RefObject<HTMLTextAreaElement>}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={config.placeholder}
              rows={3}
              className="input-field resize-none"
            />
          ) : (
            <input
              ref={inputRef as React.RefObject<HTMLInputElement>}
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={config.placeholder}
              className="input-field"
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            />
          )}

          {type === 'alert' && (
            <input
              type="text"
              value={secondary}
              onChange={(e) => setSecondary(e.target.value)}
              placeholder="Açıklama (isteğe bağlı)..."
              className="input-field"
            />
          )}

          {type === 'note' && (
            <div className="flex flex-wrap gap-2">
              {NOTE_TAGS.map((t) => (
                <button
                  key={t.value}
                  onClick={() => setNoteTag(t.value)}
                  className={`text-xs px-2.5 py-1 rounded-full border transition-all ${
                    noteTag === t.value
                      ? 'bg-caramel-500/20 border-caramel-500/50 text-caramel-300'
                      : 'bg-espresso-800 border-espresso-700 text-espresso-400 hover:border-espresso-600'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          )}

          {type === 'alert' && (
            <div className="flex gap-2">
              {PRIORITIES.map((p) => (
                <button
                  key={p.value}
                  onClick={() => setPriority(p.value)}
                  className={`flex-1 text-xs px-2 py-1.5 rounded-lg border transition-all ${
                    priority === p.value
                      ? p.value === 'critical'
                        ? 'bg-red-900/40 border-red-700 text-red-300'
                        : p.value === 'warning'
                        ? 'bg-caramel-900/40 border-caramel-700 text-caramel-300'
                        : 'bg-espresso-700 border-espresso-600 text-espresso-200'
                      : 'bg-espresso-800 border-espresso-700 text-espresso-400 hover:border-espresso-600'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex gap-3 mt-5">
          <button onClick={onClose} className="flex-1 btn-ghost text-center">İptal</button>
          <button
            onClick={handleSubmit}
            disabled={!text.trim()}
            className="flex-1 btn-primary disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Kaydet
          </button>
        </div>
      </div>
    </div>
  );
}
