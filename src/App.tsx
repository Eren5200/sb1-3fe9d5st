import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import QuickAddModal from './components/QuickAddModal';
import Dashboard from './pages/Dashboard';
import PatronNotlari from './pages/PatronNotlari';
import AkilliUyarilar from './pages/AkilliUyarilar';
import GorevTakibi from './pages/GorevTakibi';
import GunlukOperasyon from './pages/skeletons/GunlukOperasyon';
import SatinAlma from './pages/skeletons/SatinAlma';
import Finans from './pages/skeletons/Finans';
import Personel from './pages/skeletons/Personel';
import BakimAriza from './pages/skeletons/BakimAriza';
import Raporlar from './pages/skeletons/Raporlar';
import Ayarlar from './pages/skeletons/Ayarlar';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { Page, PatronNote, Alert, Task, NoteTag, Priority } from './types';

function generateId() {
  return Math.random().toString(36).slice(2, 11);
}

const SEED_NOTES: PatronNote[] = [
  { id: '1', content: 'Salı günü tedarikçiyle randevu var. Fiyat listesini önceden gözden geçir.', tag: 'tedarik', createdAt: new Date(Date.now() - 86400000).toISOString() },
  { id: '2', content: 'Ahmet\'in performansı bu hafta çok iyiydi. Takdir edilmeli.', tag: 'personel', createdAt: new Date(Date.now() - 172800000).toISOString() },
];

const SEED_ALERTS: Alert[] = [
  { id: '1', title: 'Havalandırma Bakımı Gecikti', description: 'Mayıs başında yapılması gereken bakım hâlâ tamamlanmadı.', priority: 'critical', status: 'open', createdAt: new Date(Date.now() - 259200000).toISOString() },
  { id: '2', title: 'Kira Ödemesi Yaklaşıyor', description: '15 Mayıs\'a 8 gün kaldı.', priority: 'warning', status: 'open', createdAt: new Date(Date.now() - 86400000).toISOString() },
];

const SEED_TASKS: Task[] = [
  { id: '1', title: 'Tedarikçi tekliflerini karşılaştır', status: 'open', dueDate: new Date(Date.now() + 172800000).toISOString().split('T')[0], createdAt: new Date().toISOString() },
  { id: '2', title: 'Bakım firmasını ara', status: 'open', dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0], createdAt: new Date().toISOString() },
  { id: '3', title: 'Aylık stok gözden geçirme', status: 'done', createdAt: new Date(Date.now() - 86400000).toISOString() },
];

type ModalType = 'note' | 'alert' | 'task';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [modal, setModal] = useState<ModalType | null>(null);

  const [notes, setNotes] = useLocalStorage<PatronNote[]>('nocca_notes', SEED_NOTES);
  const [alerts, setAlerts] = useLocalStorage<Alert[]>('nocca_alerts', SEED_ALERTS);
  const [tasks, setTasks] = useLocalStorage<Task[]>('nocca_tasks', SEED_TASKS);

  // Note handlers
  const addNote = (note: Omit<PatronNote, 'id' | 'createdAt'>) => {
    const newNote: PatronNote = { ...note, id: generateId(), createdAt: new Date().toISOString() };
    setNotes([newNote, ...notes]);
  };
  const deleteNote = (id: string) => setNotes(notes.filter((n) => n.id !== id));

  // Alert handlers
  const addAlert = (alert: Omit<Alert, 'id' | 'createdAt' | 'status'>) => {
    const newAlert: Alert = { ...alert, id: generateId(), status: 'open', createdAt: new Date().toISOString() };
    setAlerts([newAlert, ...alerts]);
  };
  const resolveAlert = (id: string) => {
    setAlerts(alerts.map((a) => a.id === id ? { ...a, status: 'resolved' } : a));
  };

  // Task handlers
  const addTask = (task: Omit<Task, 'id' | 'createdAt' | 'status'>) => {
    const newTask: Task = { ...task, id: generateId(), status: 'open', createdAt: new Date().toISOString() };
    setTasks([newTask, ...tasks]);
  };
  const toggleTask = (id: string) => {
    setTasks(tasks.map((t) => t.id === id ? { ...t, status: t.status === 'open' ? 'done' : 'open' } : t));
  };
  const deleteTask = (id: string) => setTasks(tasks.filter((t) => t.id !== id));

  // Modal quick-add handlers
  const handleModalNote = (content: string, tag: NoteTag) => addNote({ content, tag });
  const handleModalAlert = (title: string, description: string, priority: Priority) => addAlert({ title, description, priority });
  const handleModalTask = (title: string) => addTask({ title });

  const openCounts = {
    alerts: alerts.filter((a) => a.status === 'open').length,
    tasks: tasks.filter((t) => t.status === 'open').length,
    notes: notes.length,
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return (
          <Dashboard
            notes={notes}
            alerts={alerts}
            tasks={tasks}
            onNavigate={setCurrentPage}
            onQuickNote={() => setModal('note')}
            onQuickAlert={() => setModal('alert')}
            onQuickTask={() => setModal('task')}
          />
        );
      case 'patron-notlari':
        return <PatronNotlari notes={notes} onAdd={addNote} onDelete={deleteNote} />;
      case 'akilli-uyarilar':
        return <AkilliUyarilar alerts={alerts} onAdd={addAlert} onResolve={resolveAlert} />;
      case 'gorev-takibi':
        return <GorevTakibi tasks={tasks} onAdd={addTask} onToggle={toggleTask} onDelete={deleteTask} />;
      case 'gunluk-operasyon':
        return <GunlukOperasyon />;
      case 'satin-alma':
        return <SatinAlma />;
      case 'finans':
        return <Finans />;
      case 'personel':
        return <Personel />;
      case 'bakim-ariza':
        return <BakimAriza />;
      case 'raporlar':
        return <Raporlar />;
      case 'ayarlar':
        return <Ayarlar />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-espresso-950 flex">
      <Sidebar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        alertCount={openCounts.alerts}
        taskCount={openCounts.tasks}
        noteCount={openCounts.notes}
      />

      {/* Main content */}
      <div className="flex-1 flex flex-col min-h-screen ml-60">
        <Header currentPage={currentPage} />
        <main className="flex-1 overflow-y-auto p-6">
          {renderPage()}
        </main>
      </div>

      <QuickAddModal
        type={modal}
        onClose={() => setModal(null)}
        onAddNote={handleModalNote}
        onAddAlert={handleModalAlert}
        onAddTask={handleModalTask}
      />
    </div>
  );
}
