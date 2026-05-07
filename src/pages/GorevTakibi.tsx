import { useState } from 'react';
import { Plus, CheckCircle2, Circle, Trash2, CheckSquare, Calendar } from 'lucide-react';
import type { Task } from '../types';

interface GorevTakibiProps {
  tasks: Task[];
  onAdd: (task: Omit<Task, 'id' | 'createdAt' | 'status'>) => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function GorevTakibi({ tasks, onAdd, onToggle, onDelete }: GorevTakibiProps) {
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [filter, setFilter] = useState<'all' | 'open' | 'done'>('open');
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const handleAdd = () => {
    if (!title.trim()) return;
    onAdd({ title: title.trim(), description: description.trim() || undefined, dueDate: dueDate || undefined });
    setTitle('');
    setDescription('');
    setDueDate('');
    setShowForm(false);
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

  const openTasks = tasks.filter((t) => t.status === 'open');
  const doneTasks = tasks.filter((t) => t.status === 'done');

  const filtered = tasks.filter((t) => {
    if (filter === 'open') return t.status === 'open';
    if (filter === 'done') return t.status === 'done';
    return true;
  });

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card text-center">
          <p className="text-2xl font-bold text-caramel-400">{openTasks.length}</p>
          <p className="text-xs text-espresso-400 mt-1">Açık Görev</p>
        </div>
        <div className="card text-center">
          <p className="text-2xl font-bold text-emerald-400">{doneTasks.length}</p>
          <p className="text-xs text-espresso-400 mt-1">Tamamlandı</p>
        </div>
        <div className="card text-center">
          <p className="text-2xl font-bold text-espresso-300">{tasks.length}</p>
          <p className="text-xs text-espresso-400 mt-1">Toplam</p>
        </div>
      </div>

      {/* Header Actions */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2">
          {(['open', 'done', 'all'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
                filter === f
                  ? 'bg-espresso-700 border-espresso-600 text-cream-100'
                  : 'bg-espresso-900 border-espresso-800 text-espresso-400 hover:border-espresso-700'
              }`}
            >
              {f === 'open' ? 'Açık' : f === 'done' ? 'Tamamlandı' : 'Tümü'}
            </button>
          ))}
        </div>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center gap-2">
          <Plus size={14} />
          Görev Ekle
        </button>
      </div>

      {/* Add Form */}
      {showForm && (
        <div className="card border-caramel-800/40">
          <p className="text-sm font-semibold text-cream-100 mb-4">Yeni Görev</p>
          <div className="space-y-3">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Görev başlığı..."
              className="input-field"
              onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
            />
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Notlar / detay (isteğe bağlı)..."
              rows={2}
              className="input-field resize-none"
            />
            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center gap-2">
                <Calendar size={13} className="text-espresso-400" />
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="input-field w-auto"
                />
              </div>
              <div className="ml-auto flex gap-2">
                <button onClick={() => setShowForm(false)} className="btn-ghost">İptal</button>
                <button
                  onClick={handleAdd}
                  disabled={!title.trim()}
                  className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Kaydet
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tasks List */}
      {filtered.length === 0 ? (
        <div className="card py-12 text-center">
          <CheckSquare size={32} className="text-espresso-700 mx-auto mb-3" />
          <p className="text-sm text-espresso-400">
            {filter === 'open' ? 'Açık görev yok. Harika!' : 'Görev bulunamadı.'}
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((task) => (
            <TaskRow
              key={task.id}
              task={task}
              onToggle={onToggle}
              onDelete={handleDelete}
              isConfirmingDelete={confirmDelete === task.id}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function TaskRow({
  task, onToggle, onDelete, isConfirmingDelete,
}: {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  isConfirmingDelete: boolean;
}) {
  const isDone = task.status === 'done';
  const isOverdue = task.dueDate && !isDone && new Date(task.dueDate) < new Date();

  return (
    <div className={`card-hover group flex items-start gap-3 ${isDone ? 'opacity-60' : ''}`}>
      <button
        onClick={() => onToggle(task.id)}
        className="flex-shrink-0 mt-0.5 transition-colors duration-150"
      >
        {isDone
          ? <CheckCircle2 size={18} className="text-emerald-500" />
          : <Circle size={18} className="text-espresso-600 hover:text-caramel-400" />
        }
      </button>
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-medium ${isDone ? 'line-through text-espresso-500' : 'text-espresso-100'}`}>
          {task.title}
        </p>
        {task.description && (
          <p className="text-xs text-espresso-500 mt-0.5">{task.description}</p>
        )}
        <div className="flex items-center gap-3 mt-1.5">
          {task.dueDate && (
            <span className={`text-xs flex items-center gap-1 ${isOverdue ? 'text-red-400' : 'text-espresso-500'}`}>
              <Calendar size={11} />
              {new Date(task.dueDate).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' })}
              {isOverdue && ' · Gecikti'}
            </span>
          )}
          <span className="text-xs text-espresso-600">
            {new Date(task.createdAt).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' })}
          </span>
        </div>
      </div>
      <button
        onClick={() => onDelete(task.id)}
        className={`flex-shrink-0 p-1.5 rounded-lg transition-all duration-150 ${
          isConfirmingDelete
            ? 'bg-red-900/40 text-red-400 border border-red-800'
            : 'text-espresso-600 hover:text-red-400 hover:bg-red-900/20 opacity-0 group-hover:opacity-100'
        }`}
        title={isConfirmingDelete ? 'Tekrar tıkla — sil' : 'Görevi sil'}
      >
        <Trash2 size={14} />
      </button>
    </div>
  );
}
