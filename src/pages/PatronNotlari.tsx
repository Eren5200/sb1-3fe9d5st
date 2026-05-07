import { useState } from 'react';
import { Plus, Trash2, BookText, Search, Tag } from 'lucide-react';
import type { PatronNote, NoteTag } from '../types';

interface PatronNotlariProps {
  notes: PatronNote[];
  onAdd: (note: Omit<PatronNote, 'id' | 'createdAt'>) => void;
  onDelete: (id: string) => void;
}

const TAGS: { value: NoteTag; label: string }[] = [
  { value: 'genel', label: 'Genel' },
  { value: 'personel', label: 'Personel' },
  { value: 'finans', label: 'Finans' },
  { value: 'tedarik', label: 'Tedarik' },
  { value: 'acil', label: 'Acil' },
];

const TAG_STYLES: Record<NoteTag, string> = {
  genel: 'badge-info',
  personel: 'badge-warning',
  finans: 'badge-info',
  tedarik: 'badge-info',
  acil: 'badge-critical',
};

export default function PatronNotlari({ notes, onAdd, onDelete }: PatronNotlariProps) {
  const [content, setContent] = useState('');
  const [tag, setTag] = useState<NoteTag>('genel');
  const [search, setSearch] = useState('');
  const [filterTag, setFilterTag] = useState<NoteTag | 'all'>('all');
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const handleAdd = () => {
    const trimmed = content.trim();
    if (!trimmed) return;
    onAdd({ content: trimmed, tag });
    setContent('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      handleAdd();
    }
  };

  const handleDelete = (id: string) => {
    if (confirmDelete === id) {
      onDelete(id);
      setConfirmDelete(null);
    } else {
      setConfirmDelete(id);
      setTimeout(() => setConfirmDelete(null), 3000);
    }
  };

  const filtered = notes
    .filter((n) => filterTag === 'all' || n.tag === filterTag)
    .filter((n) => !search || n.content.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Add Note */}
      <div className="card">
        <div className="flex items-center gap-2 mb-4">
          <BookText size={16} className="text-caramel-400" />
          <span className="text-sm font-semibold text-cream-100">Yeni Not Ekle</span>
        </div>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Not içeriğini yaz... (Ctrl+Enter ile kaydet)"
          rows={3}
          className="input-field resize-none mb-3"
        />
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <Tag size={13} className="text-espresso-400" />
            {TAGS.map((t) => (
              <button
                key={t.value}
                onClick={() => setTag(t.value)}
                className={`text-xs px-2.5 py-1 rounded-full border transition-all duration-150 ${
                  tag === t.value
                    ? 'bg-caramel-500/20 border-caramel-500/50 text-caramel-300'
                    : 'bg-espresso-800 border-espresso-700 text-espresso-400 hover:border-espresso-600 hover:text-espresso-200'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <button
            onClick={handleAdd}
            disabled={!content.trim()}
            className="ml-auto btn-primary flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Plus size={14} />
            Kaydet
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-48">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-espresso-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Not ara..."
            className="input-field pl-8"
          />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setFilterTag('all')}
            className={`text-xs px-2.5 py-1.5 rounded-lg border transition-all ${
              filterTag === 'all'
                ? 'bg-espresso-700 border-espresso-600 text-cream-100'
                : 'bg-espresso-900 border-espresso-800 text-espresso-400 hover:border-espresso-700'
            }`}
          >
            Tümü
          </button>
          {TAGS.map((t) => (
            <button
              key={t.value}
              onClick={() => setFilterTag(t.value)}
              className={`text-xs px-2.5 py-1.5 rounded-lg border transition-all ${
                filterTag === t.value
                  ? 'bg-espresso-700 border-espresso-600 text-cream-100'
                  : 'bg-espresso-900 border-espresso-800 text-espresso-400 hover:border-espresso-700'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Notes List */}
      {filtered.length === 0 ? (
        <div className="card py-12 text-center">
          <BookText size={32} className="text-espresso-700 mx-auto mb-3" />
          <p className="text-sm text-espresso-400">
            {notes.length === 0 ? 'Henüz not eklenmemiş.' : 'Arama sonucu bulunamadı.'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          <p className="text-xs text-espresso-500">{filtered.length} not gösteriliyor</p>
          {filtered.map((note) => (
            <div key={note.id} className="card-hover group">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={TAG_STYLES[note.tag]}>{TAGS.find((t) => t.value === note.tag)?.label}</span>
                    <span className="text-xs text-espresso-500">
                      {new Date(note.createdAt).toLocaleDateString('tr-TR', {
                        day: 'numeric', month: 'long', year: 'numeric',
                        hour: '2-digit', minute: '2-digit',
                      })}
                    </span>
                  </div>
                  <p className="text-sm text-espresso-100 leading-relaxed whitespace-pre-wrap">{note.content}</p>
                </div>
                <button
                  onClick={() => handleDelete(note.id)}
                  className={`flex-shrink-0 p-1.5 rounded-lg transition-all duration-150 ${
                    confirmDelete === note.id
                      ? 'bg-red-900/40 text-red-400 border border-red-800'
                      : 'text-espresso-600 hover:text-red-400 hover:bg-red-900/20 opacity-0 group-hover:opacity-100'
                  }`}
                  title={confirmDelete === note.id ? 'Tekrar tıkla — sil' : 'Notu sil'}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
