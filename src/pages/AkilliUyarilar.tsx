import { useState } from 'react';
import { Plus, CheckCircle2, BellRing, AlertTriangle, Info, Filter } from 'lucide-react';
import type { Alert, Priority } from '../types';

interface AkilliUyarilarProps {
  alerts: Alert[];
  onAdd: (alert: Omit<Alert, 'id' | 'createdAt' | 'status'>) => void;
  onResolve: (id: string) => void;
}

const PRIORITIES: { value: Priority; label: string }[] = [
  { value: 'critical', label: 'Kritik' },
  { value: 'warning', label: 'Dikkat' },
  { value: 'info', label: 'Bilgi' },
];

export default function AkilliUyarilar({ alerts, onAdd, onResolve }: AkilliUyarilarProps) {
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('warning');
  const [filterStatus, setFilterStatus] = useState<'all' | 'open' | 'resolved'>('open');

  const handleAdd = () => {
    if (!title.trim()) return;
    onAdd({ title: title.trim(), description: description.trim(), priority });
    setTitle('');
    setDescription('');
    setPriority('warning');
    setShowForm(false);
  };

  const filtered = alerts.filter((a) => {
    if (filterStatus === 'open') return a.status === 'open';
    if (filterStatus === 'resolved') return a.status === 'resolved';
    return true;
  });

  const openCount = alerts.filter((a) => a.status === 'open').length;
  const criticalCount = alerts.filter((a) => a.status === 'open' && a.priority === 'critical').length;

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Summary Row */}
      <div className="grid grid-cols-3 gap-4">
        <SummaryTile label="Toplam Açık" value={openCount} icon={<BellRing size={16} />} color="caramel" />
        <SummaryTile label="Kritik" value={criticalCount} icon={<AlertTriangle size={16} />} color="red" />
        <SummaryTile label="Çözüldü" value={alerts.filter((a) => a.status === 'resolved').length} icon={<CheckCircle2 size={16} />} color="green" />
      </div>

      {/* Header Actions */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-2">
          <Filter size={13} className="text-espresso-400" />
          {(['all', 'open', 'resolved'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
                filterStatus === s
                  ? 'bg-espresso-700 border-espresso-600 text-cream-100'
                  : 'bg-espresso-900 border-espresso-800 text-espresso-400 hover:border-espresso-700'
              }`}
            >
              {s === 'all' ? 'Tümü' : s === 'open' ? 'Açık' : 'Çözüldü'}
            </button>
          ))}
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={14} />
          Uyarı Ekle
        </button>
      </div>

      {/* Add Form */}
      {showForm && (
        <div className="card border-caramel-800/50">
          <p className="text-sm font-semibold text-cream-100 mb-4">Yeni Uyarı</p>
          <div className="space-y-3">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Uyarı başlığı..."
              className="input-field"
            />
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Açıklama (isteğe bağlı)..."
              rows={2}
              className="input-field resize-none"
            />
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-xs text-espresso-400">Öncelik:</span>
              {PRIORITIES.map((p) => (
                <button
                  key={p.value}
                  onClick={() => setPriority(p.value)}
                  className={`text-xs px-2.5 py-1 rounded-full border transition-all ${
                    priority === p.value
                      ? getPriorityActiveClass(p.value)
                      : 'bg-espresso-800 border-espresso-700 text-espresso-400 hover:border-espresso-600'
                  }`}
                >
                  {p.label}
                </button>
              ))}
              <div className="ml-auto flex gap-2">
                <button onClick={() => setShowForm(false)} className="btn-ghost">İptal</button>
                <button onClick={handleAdd} disabled={!title.trim()} className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed">
                  Kaydet
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Alerts List */}
      {filtered.length === 0 ? (
        <div className="card py-12 text-center">
          <BellRing size={32} className="text-espresso-700 mx-auto mb-3" />
          <p className="text-sm text-espresso-400">
            {filterStatus === 'open' ? 'Açık uyarı yok.' : 'Uyarı bulunamadı.'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((alert) => (
            <AlertCard key={alert.id} alert={alert} onResolve={onResolve} />
          ))}
        </div>
      )}
    </div>
  );
}

function AlertCard({ alert, onResolve }: { alert: Alert; onResolve: (id: string) => void }) {
  const isResolved = alert.status === 'resolved';

  return (
    <div className={`card group transition-all duration-200 ${isResolved ? 'opacity-60' : 'hover:border-espresso-700'}`}>
      <div className="flex items-start gap-3">
        <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${getPriorityDotClass(alert.priority)}`} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="text-sm font-medium text-espresso-100">{alert.title}</span>
            <PriorityBadge priority={alert.priority} />
            {isResolved && <span className="badge-success">Çözüldü</span>}
          </div>
          {alert.description && (
            <p className="text-sm text-espresso-400 mb-2">{alert.description}</p>
          )}
          <p className="text-xs text-espresso-600">
            {new Date(alert.createdAt).toLocaleDateString('tr-TR', {
              day: 'numeric', month: 'long', year: 'numeric',
            })}
          </p>
        </div>
        {!isResolved && (
          <button
            onClick={() => onResolve(alert.id)}
            className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 bg-emerald-900/20 border border-emerald-800/50 hover:bg-emerald-900/40 text-emerald-400 text-xs rounded-lg transition-all duration-150"
          >
            <CheckCircle2 size={13} />
            Çözüldü
          </button>
        )}
      </div>
    </div>
  );
}

function SummaryTile({ label, value, icon, color }: { label: string; value: number; icon: React.ReactNode; color: 'caramel' | 'red' | 'green' }) {
  const colors = {
    caramel: 'text-caramel-400 bg-caramel-500/10 border-caramel-800/50',
    red: 'text-red-400 bg-red-900/20 border-red-800/50',
    green: 'text-emerald-400 bg-emerald-900/20 border-emerald-800/50',
  };
  return (
    <div className={`card flex items-center gap-3 border ${colors[color]}`}>
      <div className="opacity-70">{icon}</div>
      <div>
        <p className="text-lg font-bold">{value}</p>
        <p className="text-xs text-espresso-400">{label}</p>
      </div>
    </div>
  );
}

function PriorityBadge({ priority }: { priority: Priority }) {
  if (priority === 'critical') return <span className="badge-critical">Kritik</span>;
  if (priority === 'warning') return <span className="badge-warning">Dikkat</span>;
  return <span className="badge-info flex items-center gap-1"><Info size={10} />Bilgi</span>;
}

function getPriorityDotClass(priority: Priority) {
  if (priority === 'critical') return 'bg-red-500';
  if (priority === 'warning') return 'bg-caramel-500';
  return 'bg-espresso-500';
}

function getPriorityActiveClass(priority: Priority) {
  if (priority === 'critical') return 'bg-red-900/40 border-red-700 text-red-300';
  if (priority === 'warning') return 'bg-caramel-900/40 border-caramel-700 text-caramel-300';
  return 'bg-espresso-700 border-espresso-600 text-espresso-200';
}
