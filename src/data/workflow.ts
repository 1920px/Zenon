import type { WorkflowStep, AntiSpamFeature } from '@/types';
import { Shield, Clock, Bell } from 'lucide-react';

export const workflowSteps: WorkflowStep[] = [
  {
    step: 1,
    title: 'Daftar Watch',
    desc: 'User terdaftar whitelist menggunakan command /5m watch <nama> untuk mulai memantau pemain.',
    color: 'text-violet-400',
    borderColor: 'border-violet-500/30',
  },
  {
    step: 2,
    title: 'Uji Coba DM Test',
    desc: 'Bot langsung mengirimkan DM test. Jika DM diblokir, bot akan menjadwalkan auto-retry tiap 10 menit.',
    color: 'text-blue-400',
    borderColor: 'border-blue-500/30',
  },
  {
    step: 3,
    title: 'Polling Background',
    desc: 'Tiap 30 detik bot memeriksa status server yang ada di watchlist secara efisien dan paralel.',
    color: 'text-emerald-400',
    borderColor: 'border-emerald-500/30',
  },
  {
    step: 4,
    title: 'Notifikasi DM Sesi',
    desc: 'Kirim DM 🟢 Online (+Ping) dan 🔴 Offline (+Time range & Durasi bermain). Auto delete pesan DM setelah 1 minggu.',
    color: 'text-amber-400',
    borderColor: 'border-amber-500/30',
  },
];

export const antiSpamFeatures: AntiSpamFeature[] = [
  {
    icon: Shield,
    title: 'Hysteresis Protection',
    desc: 'Butuh 2 tick (60 detik) sebelum notif offline',
    color: 'text-amber-400',
    bgColor: 'bg-amber-500/10',
  },
  {
    icon: Clock,
    title: 'Anti-Flapping',
    desc: 'Cooldown 2 menit antar notifikasi',
    color: 'text-rose-400',
    bgColor: 'bg-rose-500/10',
  },
  {
    icon: Bell,
    title: 'Auto-Retry DM',
    desc: 'Coba ulang tiap 10 menit jika DM diblokir',
    color: 'text-cyan-400',
    bgColor: 'bg-cyan-500/10',
  },
];
