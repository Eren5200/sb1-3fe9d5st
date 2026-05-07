import { useState, useEffect } from 'react';
import { MapPin, Clock } from 'lucide-react';

const PAGE_TITLES: Record<string, string> = {
  dashboard: 'Dashboard',
  'patron-notlari': 'Patron Notları',
  'akilli-uyarilar': 'Akıllı Uyarılar',
  'gorev-takibi': 'Görev Takibi',
  'gunluk-operasyon': 'Günlük Operasyon',
  'satin-alma': 'Satın Alma Kararları',
  finans: 'Finans Özeti',
  personel: 'Personel',
  'bakim-ariza': 'Bakım & Arıza',
  raporlar: 'Raporlar',
  ayarlar: 'Ayarlar',
};

const PAGE_SUBTITLES: Record<string, string> = {
  dashboard: 'Günün genel görünümü',
  'patron-notlari': 'Günlük notlar ve hatırlatmalar',
  'akilli-uyarilar': 'Kritik konular ve öncelikli durumlar',
  'gorev-takibi': 'Açık görevler ve tamamlananlar',
  'gunluk-operasyon': 'Vardiya ve operasyon bilgileri',
  'satin-alma': 'Satın alma kararları ve teklifler',
  finans: 'Finansal özet ve takip',
  personel: 'Personel durumu ve notlar',
  'bakim-ariza': 'Ekipman bakım ve arıza kayıtları',
  raporlar: 'Dönemsel raporlar ve analizler',
  ayarlar: 'Sistem ve şube ayarları',
};

interface HeaderProps {
  currentPage: string;
}

export default function Header({ currentPage }: HeaderProps) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const dateStr = time.toLocaleDateString('tr-TR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const timeStr = time.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });

  return (
    <header className="h-16 bg-espresso-950 border-b border-espresso-800 flex items-center justify-between px-6 flex-shrink-0">
      <div className="min-w-0">
        <h1 className="text-base font-semibold text-cream-100 leading-tight truncate">
          {PAGE_TITLES[currentPage] || 'Dashboard'}
        </h1>
        <p className="text-xs text-espresso-400 leading-tight">{PAGE_SUBTITLES[currentPage]}</p>
      </div>

      <div className="flex items-center gap-4 flex-shrink-0 ml-4">
        <div className="hidden sm:flex items-center gap-1.5 text-espresso-400 text-xs">
          <MapPin size={12} />
          <span>Bahçelievler Şube</span>
        </div>
        <div className="flex items-center gap-1.5 text-espresso-400 text-xs">
          <Clock size={12} />
          <span className="hidden md:inline">{dateStr} · </span>
          <span className="font-medium text-espresso-300">{timeStr}</span>
        </div>
      </div>
    </header>
  );
}
