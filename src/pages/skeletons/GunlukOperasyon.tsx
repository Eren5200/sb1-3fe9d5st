import { ClipboardList, Clock, Users, Sun, Moon, FileText } from 'lucide-react';

export default function GunlukOperasyon() {
  return (
    <div className="space-y-6 max-w-4xl">
      <ComingSoonBanner
        title="Günlük Operasyon"
        description="Vardiya notları, açılış/kapanış kontrol listeleri ve günlük gözlemler bu modülde toplanacak."
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <PreviewCard icon={<Sun size={18} className="text-caramel-400" />} title="Sabah Vardiyası" lines={['07:30 — 14:00', '2 Personel', 'Açılış kontrol: Bekliyor']} />
        <PreviewCard icon={<Clock size={18} className="text-caramel-400" />} title="Öğlen Vardiyası" lines={['14:00 — 18:00', '2 Personel', 'Aktif vardiya']} />
        <PreviewCard icon={<Moon size={18} className="text-caramel-400" />} title="Akşam Vardiyası" lines={['18:00 — 22:00', '1 Personel', 'Kapanış kontrol: Bekliyor']} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <SkeletonSection
          icon={<ClipboardList size={16} className="text-espresso-400" />}
          title="Açılış Kontrol Listesi"
          items={['Ekipman kontrolü', 'Temizlik ve düzen', 'Stok ilk görünüm', 'Kasa kontrolü', 'Personel briefing']}
        />
        <SkeletonSection
          icon={<FileText size={16} className="text-espresso-400" />}
          title="Günlük Gözlem Notu"
          items={['Müşteri yoğunluğu', 'Ekipman durumu', 'Personel performansı', 'Öne çıkan olaylar', 'Yarın için notlar']}
        />
      </div>

      <SkeletonSection
        icon={<Users size={16} className="text-espresso-400" />}
        title="Vardiya Personel Durumu"
        items={['Ahmet K. — Sabah', 'Selin T. — Öğlen', 'Mert Y. — Akşam', 'Yedek: Boş']}
      />
    </div>
  );
}

function ComingSoonBanner({ title, description }: { title: string; description: string }) {
  return (
    <div className="bg-espresso-900 border border-espresso-700 rounded-xl p-5 flex items-start gap-4">
      <div className="w-2 h-2 rounded-full bg-caramel-500 mt-2 flex-shrink-0" />
      <div>
        <p className="text-sm font-semibold text-cream-100 mb-1">{title} — Yakında Aktif</p>
        <p className="text-sm text-espresso-400">{description}</p>
      </div>
    </div>
  );
}

function PreviewCard({ icon, title, lines }: { icon: React.ReactNode; title: string; lines: string[] }) {
  return (
    <div className="card">
      <div className="flex items-center gap-2 mb-3">
        {icon}
        <span className="text-sm font-medium text-espresso-200">{title}</span>
      </div>
      <div className="space-y-1.5">
        {lines.map((line, i) => (
          <p key={i} className="text-xs text-espresso-400">{line}</p>
        ))}
      </div>
    </div>
  );
}

function SkeletonSection({ icon, title, items }: { icon: React.ReactNode; title: string; items: string[] }) {
  return (
    <div className="card">
      <div className="flex items-center gap-2 mb-4">
        {icon}
        <span className="text-sm font-medium text-espresso-200">{title}</span>
      </div>
      <div className="space-y-2">
        {items.map((item, i) => (
          <div key={i} className="flex items-center gap-3 py-2 border-b border-espresso-800 last:border-0">
            <div className="w-4 h-4 rounded border border-espresso-700 bg-espresso-800 flex-shrink-0" />
            <span className="text-sm text-espresso-400">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
