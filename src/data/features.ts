import type { Feature } from '@/types';
import {
  Users, Search, Bell, Shield, Clock, Zap,
} from 'lucide-react';

export const featuresData: Feature[] = [
  {
    icon: Users,
    title: 'Real-time Player List',
    desc: 'Pagination, banner server, dan detail lengkap',
    color: 'text-purple-400',
  },
  {
    icon: Search,
    title: 'Pencarian Canggih',
    desc: 'Cari berdasarkan nama atau ID slot pemain',
    color: 'text-cyan-400',
  },
  {
    icon: Bell,
    title: 'Notifikasi DM Otomatis',
    desc: 'Dapatkan alert online/offline + durasi session',
    color: 'text-emerald-400',
  },
  {
    icon: Shield,
    title: 'Whitelist & Anti-Spam',
    desc: 'Hysteresis, anti-flapping, auto-retry DM',
    color: 'text-amber-400',
  },
  {
    icon: Clock,
    title: 'Session Duration',
    desc: 'Catat waktu bermain setiap pemain',
    color: 'text-rose-400',
  },
  {
    icon: Zap,
    title: 'Stale Cache & Multi-Server',
    desc: 'Performa tinggi, dukungan banyak server',
    color: 'text-indigo-400',
  },
];
