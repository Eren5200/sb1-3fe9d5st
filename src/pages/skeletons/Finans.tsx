import { TrendingUp, TrendingDown, DollarSign, CreditCard, Calendar } from 'lucide-react';

const payments = [
  { label: 'Kira', date: '15 Mayıs', amount: '₺45.000', type: 'Gider', urgency: 'warning' },
  { label: 'Personel Maaşları', date: '1 Haziran', amount: '₺28.500', type: 'Gider', urgency: 'info' },
  { label: 'Sigorta Yenileme', date: '20 Mayıs', amount: '₺3.200', type: 'Gider', urgency: 'warning' },
  { label: 'Ekipman Bakım', date: '28 Mayıs', amount: '₺1.800', type: 'Gider', urgency: 'info' },
];

export default function Finans() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="bg-espresso-900 border border-espresso-700 rounded-xl p-5 flex items-start gap-4">
        <div className="w-2 h-2 rounded-full bg-caramel-500 mt-2 flex-shrink-0" />
        <div>
          <p className="text-sm font-semibold text-cream-100 mb-1">Finans Özeti — Yakında Aktif</p>
          <p className="text-sm text-espresso-400">Gelir/gider takibi, ödeme takvimi ve finansal özet bu modülde yer alacak.</p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <FinanceStat icon={<DollarSign size={16} className="text-emerald-400" />} label="Bu Ay Gelir" value="₺127.400" sub="Tahmini" color="green" />
        <FinanceStat icon={<TrendingDown size={16} className="text-red-400" />} label="Bu Ay Gider" value="₺89.200" sub="Tahmini" color="red" />
        <FinanceStat icon={<TrendingUp size={16} className="text-caramel-400" />} label="Net" value="₺38.200" sub="Tahmini" color="caramel" />
        <FinanceStat icon={<CreditCard size={16} className="text-espresso-400" />} label="Bekleyen Ödeme" value="4" sub="Bu ay" color="neutral" />
      </div>

      <div className="card">
        <div className="flex items-center gap-2 mb-4">
          <Calendar size={16} className="text-espresso-400" />
          <span className="text-sm font-medium text-espresso-200">Ödeme Takvimi</span>
          <span className="badge-info ml-auto">Manuel Giriş — Faz 2</span>
        </div>
        <div className="space-y-2">
          {payments.map((p, i) => (
            <div key={i} className="flex items-center justify-between py-2.5 border-b border-espresso-800 last:border-0 gap-3">
              <div className="flex-1 min-w-0">
                <p className="text-sm text-espresso-100">{p.label}</p>
                <p className="text-xs text-espresso-500">{p.date}</p>
              </div>
              <span className={p.urgency === 'warning' ? 'badge-warning' : 'badge-info'}>{p.amount}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-espresso-200 mb-4">Aylık Gelir Trendi</p>
        <div className="flex items-end gap-2 h-20">
          {[65, 80, 72, 90, 85, 95, 88].map((h, i) => (
            <div key={i} className="flex-1 bg-caramel-500/20 rounded-t" style={{ height: `${h}%` }}>
              <div className="w-full bg-caramel-500/60 rounded-t" style={{ height: '100%' }} />
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-2">
          {['Kas', 'Ara', 'Mar', 'Nis', 'May', 'Haz', 'Tem'].map((m) => (
            <span key={m} className="text-xs text-espresso-600 flex-1 text-center">{m}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function FinanceStat({ icon, label, value, sub, color }: { icon: React.ReactNode; label: string; value: string; sub: string; color: string }) {
  const textColors: Record<string, string> = {
    green: 'text-emerald-400', red: 'text-red-400', caramel: 'text-caramel-400', neutral: 'text-espresso-300',
  };
  return (
    <div className="card">
      <div className="flex items-center gap-2 mb-2">{icon}<span className="text-xs text-espresso-400">{label}</span></div>
      <p className={`text-xl font-bold ${textColors[color]}`}>{value}</p>
      <p className="text-xs text-espresso-500 mt-0.5">{sub}</p>
    </div>
  );
}
