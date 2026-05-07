import { ShoppingCart, Package, TrendingDown, Clock, Star } from 'lucide-react';

export default function SatinAlma() {
  const decisions = [
    { item: 'Espresso Çekirdeği — Yeni Tedarikçi Teklifi', status: 'Değerlendiriliyor', priority: 'Yüksek', note: 'Mevcut fiyattan %12 daha uygun' },
    { item: 'Süt Alımı — Haftalık Sipariş', status: 'Onay Bekliyor', priority: 'Rutin', note: 'Her Pazartesi sipariş verilmeli' },
    { item: 'Fincan Seti — Stok Yenileme', status: 'Araştırma', priority: 'Orta', note: '3 hafta içinde tükenebilir' },
  ];

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="bg-espresso-900 border border-espresso-700 rounded-xl p-5 flex items-start gap-4">
        <div className="w-2 h-2 rounded-full bg-caramel-500 mt-2 flex-shrink-0" />
        <div>
          <p className="text-sm font-semibold text-cream-100 mb-1">Satın Alma Kararları — Yakında Aktif</p>
          <p className="text-sm text-espresso-400">Tedarikçi teklifleri, fiyat karşılaştırmaları ve alım kararları bu modülde takip edilecek.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard icon={<Clock size={16} className="text-caramel-400" />} label="Bekleyen Karar" value="3" />
        <StatCard icon={<TrendingDown size={16} className="text-emerald-400" />} label="Bu Ay Tasarruf" value="₺2.400" />
        <StatCard icon={<Star size={16} className="text-caramel-400" />} label="Aktif Tedarikçi" value="7" />
      </div>

      <div className="card">
        <div className="flex items-center gap-2 mb-4">
          <ShoppingCart size={16} className="text-espresso-400" />
          <span className="text-sm font-medium text-espresso-200">Bekleyen Kararlar</span>
        </div>
        <div className="space-y-3">
          {decisions.map((d, i) => (
            <div key={i} className="flex items-start justify-between gap-4 py-3 border-b border-espresso-800 last:border-0">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-espresso-100 mb-1">{d.item}</p>
                <p className="text-xs text-espresso-500">{d.note}</p>
              </div>
              <div className="flex flex-col items-end gap-1 flex-shrink-0">
                <span className="badge-warning text-xs">{d.status}</span>
                <span className="text-xs text-espresso-500">{d.priority}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="flex items-center gap-2 mb-4">
          <Package size={16} className="text-espresso-400" />
          <span className="text-sm font-medium text-espresso-200">Tedarikçi Hafızası</span>
          <span className="badge-info ml-auto">Faz 2</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {['Kahve Tedarikçi A', 'Süt Tedarikçi B', 'Ambalaj Tedarikçi C', 'Ekipman Servis D'].map((s, i) => (
            <div key={i} className="bg-espresso-800 rounded-lg p-3 text-center">
              <p className="text-xs text-espresso-400">{s}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="card flex items-center gap-3">
      {icon}
      <div>
        <p className="text-lg font-bold text-cream-100">{value}</p>
        <p className="text-xs text-espresso-400">{label}</p>
      </div>
    </div>
  );
}
