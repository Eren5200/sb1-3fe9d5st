export type Priority = 'critical' | 'warning' | 'info';
export type AlertStatus = 'open' | 'resolved';
export type TaskStatus = 'open' | 'done';
export type NoteTag = 'genel' | 'personel' | 'finans' | 'tedarik' | 'acil';

export interface PatronNote {
  id: string;
  content: string;
  tag: NoteTag;
  createdAt: string;
}

export interface Alert {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  status: AlertStatus;
  createdAt: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  dueDate?: string;
  createdAt: string;
}

export type Page =
  | 'dashboard'
  | 'patron-notlari'
  | 'akilli-uyarilar'
  | 'gorev-takibi'
  | 'gunluk-operasyon'
  | 'satin-alma'
  | 'finans'
  | 'personel'
  | 'bakim-ariza'
  | 'raporlar'
  | 'ayarlar';
