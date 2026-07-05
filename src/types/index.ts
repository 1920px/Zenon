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

/** A server card in the support section */
export interface ServerCard {
  id: string;
  initials: string;
  name: string;
  cfxCode: string;
  players: number;
  maxPlayers: number;
  watching: number;
  capacityPercent: number;
  gradientFrom: string;
  gradientTo: string;
  hoverColor: string;
}

/** A stats row item */
export interface StatItem {
  value: string;
  label: string;
  color: string;
}

/** Tab filter type for commands */
export type CommandTab = 'all' | 'whitelist' | 'owner';

/** Trust bar server name */
export interface TrustBarServer {
  name: string;
}

/** A navigation link */
export interface NavLink {
  href: string;
  label: string;
}
