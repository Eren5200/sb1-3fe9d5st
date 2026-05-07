import { Users, Star, Clock, UserCheck } from 'lucide-react';

const staff = [
  { name: 'Ahmet Kaya', role: 'Baristа', shift: 'Sabah', status: 'active', rating: 4 },
  { name: 'Selin Tunç', role: 'Kasiyer', shift: 'Öğlen', status: 'active', rating: 5 },
  { name: 'Mert Yıldız', role: 'Barista', shift: 'Akşam', status: 'active', rating: 4 },
  { name: 'Elif Demir', role: 'Barista', shift: 'İzin', status: 'leave', rating: 3 },
];

export default function Personel() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="bg-espresso-900 border border-espresso-700 rounded-xl p-5 flex items-start gap-4">
        <div className="w-2 h-2 rounded-full bg-caramel-500 mt-2 flex-shrink-0" />
        <div>
          <p className="text-sm font-semibold text-cream-100 mb-1">Personel — Yakında Aktif</p>
          <p className="text-sm text-espresso-400">Vardiya planlaması, izin takibi ve personel notları bu modülde yer alacak.</p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Tile icon={<Users size={16} className="text-caramel-400" />} label="Toplam Personel" value="4" />
        <Tile icon={<UserCheck size={16} className="text-emerald-400" />} label="Bugün Aktif" value="3" />
        <Tile icon={<Clock size={16} className="text-caramel-400" />} label="İzinde" value="1" />
        <Tile icon={<Star size={16} className="text-caramel-400" />} label="Ort. Performans" value="4.0" />
      </div>

      <div className="card">
        <div className="flex items-center gap-2 mb-4">
          <Users size={16} className="text-espresso-400" />
          <span className="text-sm font-medium text-espresso-200">Personel Listesi</span>
        </div>
        <div className="space-y-2">
          {staff.map((s, i) => (
            <div key={i} className="flex items-center gap-4 py-3 border-b border-espresso-800 last:border-0">
              <div className="w-8 h-8 rounded-full bg-espresso-700 flex items-center justify-center flex-shrink-0">
                <span className="text-xs font-semibold text-espresso-300">{s.name.charAt(0)}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-espresso-100">{s.name}</p>
                <p className="text-xs text-espresso-500">{s.role}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <span className={s.status === 'active' ? 'badge-success' : 'badge-warning'}>{s.shift}</span>
              </div>
              <div className="flex items-center gap-0.5 flex-shrink-0">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} size={10} className={j < s.rating ? 'text-caramel-400 fill-caramel-400' : 'text-espresso-700'} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Tile({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="card flex items-center gap-3">
      {icon}
      <div>
        <p className="text-xl font-bold text-cream-100">{value}</p>
        <p className="text-xs text-espresso-400">{label}</p>
      </div>
    </div>
  );
}
