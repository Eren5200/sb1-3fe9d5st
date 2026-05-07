import { BarChart2, TrendingUp, Calendar, Download } from 'lucide-react';

export default function Raporlar() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="bg-espresso-900 border border-espresso-700 rounded-xl p-5 flex items-start gap-4">
        <div className="w-2 h-2 rounded-full bg-caramel-500 mt-2 flex-shrink-0" />
        <div>
          <p className="text-sm font-semibold text-cream-100 mb-1">Raporlar — Faz 2</p>
          <p className="text-sm text-espresso-400">Haftalık ve aylık raporlar, trend analizleri ve karşılaştırmalı performans verileri bu modülde sunulacak.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <ReportCard icon={<BarChart2 size={18} className="text-caramel-400" />} title="Aylık Özet Raporu" desc="Gelir, gider ve net kar özeti" period="Mayıs 2026" />
        <ReportCard icon={<TrendingUp size={18} className="text-caramel-400" />} title="Trend Analizi" desc="3 aylık karşılaştırmalı tablo" period="Mar–May 2026" />
        <ReportCard icon={<Calendar size={18} className="text-caramel-400" />} title="Haftalık Operasyon" desc="Vardiya ve personel performansı" period="Bu Hafta" />
      </div>

      <div className="card">
        <div className="flex items-center gap-2 mb-6">
          <BarChart2 size={16} className="text-espresso-400" />
          <span className="text-sm font-medium text-espresso-200">Son 6 Ay — Gelir Trendi</span>
          <span className="badge-info ml-auto">Örnek Veri</span>
        </div>
        <div className="flex items-end gap-3 h-32">
          {[
            { month: 'Ara', val: 70 },
            { month: 'Oca', val: 60 },
            { month: 'Şub', val: 75 },
            { month: 'Mar', val: 82 },
            { month: 'Nis', val: 90 },
            { month: 'May', val: 88 },
          ].map((d) => (
            <div key={d.month} className="flex-1 flex flex-col items-center gap-1">
              <span className="text-xs text-espresso-500">{d.val}k</span>
              <div
                className="w-full bg-caramel-500/30 rounded-t border-t-2 border-caramel-500/60"
                style={{ height: `${d.val}%` }}
              />
              <span className="text-xs text-espresso-600">{d.month}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-espresso-200">Geçmiş Raporlar</span>
          <button className="flex items-center gap-2 btn-ghost text-xs opacity-50 cursor-not-allowed">
            <Download size={13} />
            Dışa Aktar
          </button>
        </div>
        <div className="space-y-2">
          {['Nisan 2026 — Aylık Özet', 'Mart 2026 — Aylık Özet', 'Şubat 2026 — Aylık Özet', 'Q1 2026 — Çeyrek Raporu'].map((r, i) => (
            <div key={i} className="flex items-center justify-between py-2.5 border-b border-espresso-800 last:border-0">
              <span className="text-sm text-espresso-300">{r}</span>
              <span className="badge-info opacity-50">Hazırlanıyor</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ReportCard({ icon, title, desc, period }: { icon: React.ReactNode; title: string; desc: string; period: string }) {
  return (
    <div className="card opacity-70">
      <div className="flex items-center gap-2 mb-3">
        {icon}
        <span className="text-sm font-medium text-espresso-200">{title}</span>
      </div>
      <p className="text-xs text-espresso-400 mb-2">{desc}</p>
      <span className="text-xs text-espresso-500">{period}</span>
    </div>
  );
}
