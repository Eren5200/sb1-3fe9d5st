import { Wrench, AlertTriangle, CheckCircle2, Clock } from 'lucide-react';

const equipment = [
  { name: 'Espresso Makinesi — La Marzocco', lastService: '12 Mart 2026', nextService: '12 Haziran 2026', status: 'ok' },
  { name: 'Kahve Değirmeni — Mazzer', lastService: '1 Nisan 2026', nextService: '1 Temmuz 2026', status: 'ok' },
  { name: 'Buzdolabı — Altındağ', lastService: '5 Ocak 2026', nextService: '5 Temmuz 2026', status: 'warning' },
  { name: 'Havalandırma Sistemi', lastService: '10 Şubat 2026', nextService: '10 Mayıs 2026', status: 'overdue' },
];

const logs = [
  { date: '2 Mayıs 2026', equipment: 'Espresso Makinesi', issue: 'Basınç ayarı yapıldı', status: 'resolved' },
  { date: '28 Nisan 2026', equipment: 'Havalandırma', issue: 'Filtre değişimi gerekiyor', status: 'open' },
  { date: '15 Nisan 2026', equipment: 'Buzdolabı', issue: 'Soğutma performansı düşük', status: 'open' },
];

export default function BakimAriza() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="bg-espresso-900 border border-espresso-700 rounded-xl p-5 flex items-start gap-4">
        <div className="w-2 h-2 rounded-full bg-caramel-500 mt-2 flex-shrink-0" />
        <div>
          <p className="text-sm font-semibold text-cream-100 mb-1">Bakım & Arıza — Yakında Aktif</p>
          <p className="text-sm text-espresso-400">Ekipman bakım takvimi, arıza kayıtları ve servis geçmişi bu modülde tutulacak.</p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatusTile icon={<CheckCircle2 size={16} className="text-emerald-400" />} label="Sağlıklı" value="2" color="green" />
        <StatusTile icon={<AlertTriangle size={16} className="text-caramel-400" />} label="Dikkat" value="1" color="caramel" />
        <StatusTile icon={<Clock size={16} className="text-red-400" />} label="Gecikmiş" value="1" color="red" />
        <StatusTile icon={<Wrench size={16} className="text-espresso-400" />} label="Toplam Ekipman" value="4" color="neutral" />
      </div>

      <div className="card">
        <div className="flex items-center gap-2 mb-4">
          <Wrench size={16} className="text-espresso-400" />
          <span className="text-sm font-medium text-espresso-200">Ekipman Bakım Takvimi</span>
        </div>
        <div className="space-y-2">
          {equipment.map((eq, i) => (
            <div key={i} className="flex items-center gap-4 py-3 border-b border-espresso-800 last:border-0 flex-wrap">
              <StatusDot status={eq.status} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-espresso-100">{eq.name}</p>
                <p className="text-xs text-espresso-500">Son bakım: {eq.lastService}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-xs text-espresso-300">Sonraki: {eq.nextService}</p>
                <span className={
                  eq.status === 'ok' ? 'badge-success' :
                  eq.status === 'warning' ? 'badge-warning' : 'badge-critical'
                }>
                  {eq.status === 'ok' ? 'Güncel' : eq.status === 'warning' ? 'Yaklaşıyor' : 'Gecikti'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle size={16} className="text-espresso-400" />
          <span className="text-sm font-medium text-espresso-200">Arıza Kayıtları</span>
        </div>
        <div className="space-y-2">
          {logs.map((log, i) => (
            <div key={i} className="flex items-start gap-3 py-3 border-b border-espresso-800 last:border-0">
              <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${log.status === 'resolved' ? 'bg-emerald-500' : 'bg-red-500'}`} />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-espresso-100">{log.equipment}</p>
                <p className="text-xs text-espresso-400">{log.issue}</p>
                <p className="text-xs text-espresso-600 mt-0.5">{log.date}</p>
              </div>
              <span className={log.status === 'resolved' ? 'badge-success' : 'badge-critical'}>
                {log.status === 'resolved' ? 'Çözüldü' : 'Açık'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatusDot({ status }: { status: string }) {
  const colors = { ok: 'bg-emerald-500', warning: 'bg-caramel-500', overdue: 'bg-red-500' };
  return <div className={`w-2 h-2 rounded-full flex-shrink-0 ${colors[status as keyof typeof colors] || 'bg-espresso-500'}`} />;
}

function StatusTile({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: string; color: string }) {
  const textColors: Record<string, string> = {
    green: 'text-emerald-400', caramel: 'text-caramel-400', red: 'text-red-400', neutral: 'text-espresso-300',
  };
  return (
    <div className="card flex items-center gap-3">
      {icon}
      <div>
        <p className={`text-xl font-bold ${textColors[color]}`}>{value}</p>
        <p className="text-xs text-espresso-400">{label}</p>
      </div>
    </div>
  );
}
