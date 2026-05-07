import { Plus, ArrowRight, AlertTriangle, CheckSquare, BookText, CreditCard, Sun } from 'lucide-react';
import type { Alert, Task, PatronNote, Page } from '../types';

interface DashboardProps {
  notes: PatronNote[];
  alerts: Alert[];
  tasks: Task[];
  onNavigate: (page: Page) => void;
  onQuickNote: () => void;
  onQuickAlert: () => void;
  onQuickTask: () => void;
}

export default function Dashboard({
  notes,
  alerts,
  tasks,
  onNavigate,
  onQuickNote,
  onQuickAlert,
  onQuickTask,
}: DashboardProps) {
  const openAlerts = alerts.filter((a) => a.status === 'open');
  const criticalAlerts = openAlerts.filter((a) => a.priority === 'critical');
  const openTasks = tasks.filter((t) => t.status === 'open');
  const recentNotes = notes.slice(0, 3);

  const today = new Date().toLocaleDateString('tr-TR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  return (
    <div className="space-y-6">
      {/* Top summary banner */}
      <div className="bg-gradient-to-r from-espresso-900 to-espresso-800 border border-espresso-700 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-caramel-500/20 border border-caramel-500/30 rounded-xl flex items-center justify-center">
            <Sun size={20} className="text-caramel-400" />
          </div>
          <div>
            <p className="text-xs text-espresso-400 mb-0.5">Bugün</p>
            <p className="text-sm font-semibold text-cream-100 capitalize">{today}</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <Stat label="Açık Uyarı" value={openAlerts.length} color={criticalAlerts.length > 0 ? 'red' : 'caramel'} />
          <Stat label="Açık Görev" value={openTasks.length} color="caramel" />
          <Stat label="Not" value={notes.length} color="neutral" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Left column - 2/3 */}
        <div className="lg:col-span-2 space-y-5">
          {/* Bugün Ne Yapmalıyım */}
          <DashboardCard
            title="Bugün Ne Yapmalıyım?"
            icon={<CheckSquare size={16} className="text-caramel-400" />}
            onMore={() => onNavigate('gorev-takibi')}
          >
            {criticalAlerts.length > 0 && (
              <div className="mb-3 p-3 bg-red-900/20 border border-red-800/50 rounded-lg flex items-start gap-2">
                <AlertTriangle size={14} className="text-red-400 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-red-300">
                  <span className="font-semibold">{criticalAlerts.length} kritik uyarı</span> çözüm bekliyor.
                </p>
              </div>
            )}
            {openTasks.length === 0 && criticalAlerts.length === 0 ? (
              <EmptyState text="Bugün tamamlanmış görünüyor. Yeni görev ekleyebilirsin." />
            ) : (
              <div className="space-y-2">
                {openTasks.slice(0, 4).map((task) => (
                  <div key={task.id} className="flex items-center gap-3 py-2 border-b border-espresso-800 last:border-0">
                    <div className="w-1.5 h-1.5 rounded-full bg-caramel-500 flex-shrink-0" />
                    <span className="text-sm text-espresso-200 flex-1 min-w-0 truncate">{task.title}</span>
                    {task.dueDate && (
                      <span className="text-xs text-espresso-500 flex-shrink-0">
                        {new Date(task.dueDate).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' })}
                      </span>
                    )}
                  </div>
                ))}
                {openTasks.length > 4 && (
                  <p className="text-xs text-espresso-500 pt-1">+{openTasks.length - 4} daha görev var</p>
                )}
              </div>
            )}
          </DashboardCard>

          {/* Açık Akıllı Uyarılar */}
          <DashboardCard
            title="Açık Akıllı Uyarılar"
            icon={<AlertTriangle size={16} className="text-caramel-400" />}
            onMore={() => onNavigate('akilli-uyarilar')}
            badge={openAlerts.length > 0 ? `${openAlerts.length} açık` : undefined}
          >
            {openAlerts.length === 0 ? (
              <EmptyState text="Aktif uyarı yok. Sorunsuz görünüyor." />
            ) : (
              <div className="space-y-2">
                {openAlerts.slice(0, 3).map((alert) => (
                  <div key={alert.id} className="flex items-start gap-3 py-2.5 border-b border-espresso-800 last:border-0">
                    <PriorityDot priority={alert.priority} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-espresso-100 truncate">{alert.title}</p>
                      <p className="text-xs text-espresso-400 truncate mt-0.5">{alert.description}</p>
                    </div>
                    <PriorityBadge priority={alert.priority} />
                  </div>
                ))}
                {openAlerts.length > 3 && (
                  <p className="text-xs text-espresso-500 pt-1">+{openAlerts.length - 3} daha uyarı var</p>
                )}
              </div>
            )}
          </DashboardCard>

          {/* Bugünkü Operasyon Durumu */}
          <DashboardCard
            title="Bugünkü Operasyon Durumu"
            icon={<Sun size={16} className="text-caramel-400" />}
            onMore={() => onNavigate('gunluk-operasyon')}
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <OperationStat label="Açılış" value="07:30" sub="Normal" />
              <OperationStat label="Kapanış" value="22:00" sub="Planlanan" />
              <OperationStat label="Vardiya" value="2 Kişi" sub="Aktif" />
            </div>
            <div className="mt-3 pt-3 border-t border-espresso-800">
              <p className="text-xs text-espresso-500">
                Detaylı operasyon kayıtları için{' '}
                <button
                  onClick={() => onNavigate('gunluk-operasyon')}
                  className="text-caramel-400 hover:text-caramel-300 underline-offset-2 hover:underline transition-colors"
                >
                  Günlük Operasyon
                </button>{' '}
                modülüne geç.
              </p>
            </div>
          </DashboardCard>
        </div>

        {/* Right column - 1/3 */}
        <div className="space-y-5">
          {/* Bekleyen Patron Notları */}
          <DashboardCard
            title="Bekleyen Patron Notları"
            icon={<BookText size={16} className="text-caramel-400" />}
            onMore={() => onNavigate('patron-notlari')}
          >
            {recentNotes.length === 0 ? (
              <EmptyState text="Henüz not eklenmemiş." />
            ) : (
              <div className="space-y-2">
                {recentNotes.map((note) => (
                  <div key={note.id} className="py-2.5 border-b border-espresso-800 last:border-0">
                    <div className="flex items-center gap-2 mb-1">
                      <NoteTagBadge tag={note.tag} />
                      <span className="text-xs text-espresso-500">
                        {new Date(note.createdAt).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' })}
                      </span>
                    </div>
                    <p className="text-sm text-espresso-200 line-clamp-2">{note.content}</p>
                  </div>
                ))}
              </div>
            )}
          </DashboardCard>

          {/* Yaklaşan Ödeme / Dikkat */}
          <DashboardCard
            title="Yaklaşan Ödeme / Dikkat"
            icon={<CreditCard size={16} className="text-caramel-400" />}
            onMore={() => onNavigate('finans')}
          >
            <div className="space-y-2">
              <PaymentItem label="Kira Ödemesi" date="15 Mayıs" amount="₺45.000" urgency="warning" />
              <PaymentItem label="Sigorta Yenileme" date="20 Mayıs" amount="₺3.200" urgency="info" />
              <PaymentItem label="Ekipman Bakım" date="28 Mayıs" amount="₺1.800" urgency="info" />
            </div>
            <p className="text-xs text-espresso-500 mt-3 pt-3 border-t border-espresso-800">
              Detaylar için Finans Özeti sayfasına gidin.
            </p>
          </DashboardCard>

          {/* Hızlı Aksiyon Kartları */}
          <div className="card">
            <p className="section-title">Hızlı Aksiyonlar</p>
            <div className="space-y-2">
              <QuickActionButton
                label="Not Ekle"
                icon={<BookText size={14} />}
                onClick={onQuickNote}
              />
              <QuickActionButton
                label="Görev Ekle"
                icon={<CheckSquare size={14} />}
                onClick={onQuickTask}
              />
              <QuickActionButton
                label="Uyarı Ekle"
                icon={<AlertTriangle size={14} />}
                onClick={onQuickAlert}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Sub-components ---

function DashboardCard({
  title,
  icon,
  children,
  onMore,
  badge,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  onMore?: () => void;
  badge?: string;
}) {
  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          {icon}
          <span className="text-sm font-semibold text-cream-100">{title}</span>
          {badge && <span className="badge-warning">{badge}</span>}
        </div>
        {onMore && (
          <button
            onClick={onMore}
            className="flex items-center gap-1 text-xs text-espresso-400 hover:text-caramel-400 transition-colors"
          >
            Tümü <ArrowRight size={12} />
          </button>
        )}
      </div>
      {children}
    </div>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="py-6 text-center">
      <p className="text-sm text-espresso-500">{text}</p>
    </div>
  );
}

function Stat({ label, value, color }: { label: string; value: number; color: 'red' | 'caramel' | 'neutral' }) {
  const colors = {
    red: 'text-red-400',
    caramel: 'text-caramel-400',
    neutral: 'text-espresso-300',
  };
  return (
    <div className="text-center">
      <p className={`text-xl font-bold ${colors[color]}`}>{value}</p>
      <p className="text-xs text-espresso-500">{label}</p>
    </div>
  );
}

function PriorityDot({ priority }: { priority: string }) {
  const colors = {
    critical: 'bg-red-500',
    warning: 'bg-caramel-500',
    info: 'bg-espresso-500',
  };
  return (
    <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${colors[priority as keyof typeof colors] || colors.info}`} />
  );
}

function PriorityBadge({ priority }: { priority: string }) {
  if (priority === 'critical') return <span className="badge-critical">Kritik</span>;
  if (priority === 'warning') return <span className="badge-warning">Dikkat</span>;
  return <span className="badge-info">Bilgi</span>;
}

function NoteTagBadge({ tag }: { tag: string }) {
  const labels: Record<string, string> = {
    genel: 'Genel', personel: 'Personel', finans: 'Finans',
    tedarik: 'Tedarik', acil: 'Acil',
  };
  const colors: Record<string, string> = {
    acil: 'badge-critical',
    personel: 'badge-warning',
    finans: 'badge-info',
    tedarik: 'badge-info',
    genel: 'badge-info',
  };
  return <span className={colors[tag] || 'badge-info'}>{labels[tag] || tag}</span>;
}

function OperationStat({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="bg-espresso-800 rounded-lg p-3">
      <p className="text-xs text-espresso-500 mb-1">{label}</p>
      <p className="text-sm font-semibold text-cream-100">{value}</p>
      <p className="text-xs text-espresso-400">{sub}</p>
    </div>
  );
}

function PaymentItem({
  label, date, amount, urgency,
}: { label: string; date: string; amount: string; urgency: 'warning' | 'info' }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-espresso-800 last:border-0">
      <div className="min-w-0">
        <p className="text-sm text-espresso-200 truncate">{label}</p>
        <p className="text-xs text-espresso-500">{date}</p>
      </div>
      <div className="ml-2 flex-shrink-0">
        <span className={urgency === 'warning' ? 'badge-warning' : 'badge-info'}>{amount}</span>
      </div>
    </div>
  );
}

function QuickActionButton({
  label, icon, onClick,
}: { label: string; icon: React.ReactNode; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 px-3 py-2.5 bg-espresso-800 hover:bg-espresso-700 border border-espresso-700 hover:border-caramel-600 rounded-lg text-sm text-espresso-200 hover:text-cream-100 transition-all duration-150 group"
    >
      <span className="text-espresso-400 group-hover:text-caramel-400 transition-colors">{icon}</span>
      <span>{label}</span>
      <Plus size={14} className="ml-auto text-espresso-600 group-hover:text-caramel-400 transition-colors" />
    </button>
  );
}
