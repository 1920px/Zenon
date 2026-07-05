import type { LucideIcon } from 'lucide-react';

/** A single feature card */
export interface Feature {
  icon: LucideIcon;
  title: string;
  desc: string;
  color: string;
}

/** A single slash command entry */
export interface Command {
  cmd: string;
  desc: string;
  tag: 'ALL' | 'WHITELIST' | 'OWNER';
}

/** A step in the workflow section */
export interface WorkflowStep {
  step: number;
  title: string;
  desc: string;
  color: string;
  borderColor: string;
}

/** An anti-spam feature highlight */
export interface AntiSpamFeature {
  icon: LucideIcon;
  title: string;
  desc: string;
  color: string;
  bgColor: string;
}

/** A server card in the support section (config only, live data from API) */
export interface ServerCard {
  id: string;
  initials: string;
  name: string;
  gradientFrom: string;
  gradientTo: string;
  hoverColor: string;
  cfxEndpoint: string;
}

/** Live data fetched from CFX API */
export interface ServerLiveData {
  online: boolean;
  players: number;
  maxPlayers: number;
}

/** A stats row item */
export interface StatItem {
  value: string;
  label: string;
  color: string;
}

/** Trust bar server name */
export interface TrustBarServer {
  name: string;
}

/** A navigation link */
export interface NavLink {
  href: string;
  label: string;
}
