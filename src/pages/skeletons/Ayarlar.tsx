import { Settings, Coffee, MapPin, Clock, Bell, Shield } from 'lucide-react';

export default function Ayarlar() {
  return (
    <div className="space-y-6 max-w-2xl">
      <div className="bg-espresso-900 border border-espresso-700 rounded-xl p-5 flex items-start gap-4">
        <div className="w-2 h-2 rounded-full bg-caramel-500 mt-2 flex-shrink-0" />
        <div>
          <p className="text-sm font-semibold text-cream-100 mb-1">Sistem Ayarları</p>
          <p className="text-sm text-espresso-400">Şube bilgileri, bildirim tercihleri ve sistem yapılandırması burada yönetilecek.</p>
        </div>
      </div>

      {/* Şube Bilgileri */}
      <div className="card">
        <div className="flex items-center gap-2 mb-4">
          <Coffee size={16} className="text-espresso-400" />
          <span className="text-sm font-medium text-espresso-200">Şube Bilgileri</span>
        </div>
        <div className="space-y-3">
          <InfoRow icon={<Coffee size={13} />} label="İşletme Adı" value="NOCCA Coffee & Roastery" />
          <InfoRow icon={<MapPin size={13} />} label="Şube" value="Bahçelievler" />
          <InfoRow icon={<Clock size={13} />} label="Çalışma Saatleri" value="07:30 — 22:00" />
        </div>
      </div>

      {/* Bildirimler */}
      <div className="card">
        <div className="flex items-center gap-2 mb-4">
          <Bell size={16} className="text-espresso-400" />
          <span className="text-sm font-medium text-espresso-200">Bildirim Tercihleri</span>
          <span className="badge-info ml-auto">Faz 2</span>
        </div>
        <div className="space-y-3 opacity-50">
          {['Kritik uyarı bildirimleri', 'Günlük özet hatırlatması', 'Bakım tarihi yaklaştığında', 'Ödeme tarihi yaklaştığında'].map((item, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-espresso-800 last:border-0">
              <span className="text-sm text-espresso-300">{item}</span>
              <div className="w-9 h-5 rounded-full bg-espresso-700 cursor-not-allowed" />
            </div>
          ))}
        </div>
      </div>

      {/* Güvenlik */}
      <div className="card">
        <div className="flex items-center gap-2 mb-4">
          <Shield size={16} className="text-espresso-400" />
          <span className="text-sm font-medium text-espresso-200">Kullanıcı & Güvenlik</span>
          <span className="badge-info ml-auto">Faz 2</span>
        </div>
        <div className="space-y-2 opacity-50">
          {['Şifre Değiştir', 'Oturum Geçmişi', 'Kullanıcı Yönetimi'].map((item, i) => (
            <div key={i} className="flex items-center justify-between py-2.5 border-b border-espresso-800 last:border-0">
              <span className="text-sm text-espresso-300">{item}</span>
              <Settings size={14} className="text-espresso-600" />
            </div>
          ))}
        </div>
      </div>

      {/* Versiyon */}
      <div className="text-center py-4">
        <p className="text-xs text-espresso-600">NOCCA Kontrol Merkezi — v1.0.0</p>
        <p className="text-xs text-espresso-700 mt-1">NOCCA Bahçelievler Şube · İlk Sürüm</p>
      </div>
    </div>
  );
}

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 py-2 border-b border-espresso-800 last:border-0">
      <span className="text-espresso-500 flex-shrink-0">{icon}</span>
      <span className="text-xs text-espresso-400 w-28 flex-shrink-0">{label}</span>
      <span className="text-sm text-espresso-100">{value}</span>
    </div>
  );
}
