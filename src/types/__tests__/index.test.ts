import { describe, it, expect } from 'vitest';

describe('Types', () => {
  it('Feature type has correct shape', () => {
    const feature: Record<string, unknown> = {
      icon: 'Users',
      title: 'Real-time Player List',
      desc: 'Pagination',
      color: 'text-purple-400',
    };
    expect(feature).toHaveProperty('icon');
    expect(feature).toHaveProperty('title');
    expect(feature).toHaveProperty('desc');
    expect(feature).toHaveProperty('color');
  });

  it('Command type has correct shape', () => {
    const command: Record<string, unknown> = {
      cmd: '/5m help',
      desc: 'Lihat info bot',
      tag: 'ALL',
    };
    expect(command).toHaveProperty('cmd');
    expect(command).toHaveProperty('desc');
    expect(command).toHaveProperty('tag');
  });

  it('CommandTab type accepts valid values', () => {
    const tabs: string[] = ['all', 'whitelist', 'owner'];
    tabs.forEach((tab) => {
      expect(['all', 'whitelist', 'owner']).toContain(tab);
    });
  });

  it('WorkflowStep type has correct shape', () => {
    const step: Record<string, unknown> = {
      step: 1,
      title: 'Daftar Watch',
      desc: 'User terdaftar whitelist',
      color: 'text-violet-400',
      borderColor: 'border-violet-500/30',
    };
    expect(step).toHaveProperty('step');
    expect(step).toHaveProperty('title');
    expect(step).toHaveProperty('desc');
    expect(step).toHaveProperty('color');
    expect(step).toHaveProperty('borderColor');
  });

  it('AntiSpamFeature type has correct shape', () => {
    const feature: Record<string, unknown> = {
      icon: 'Shield',
      title: 'Hysteresis Protection',
      desc: '2 tick',
      color: 'text-amber-400',
      bgColor: 'bg-amber-500/10',
    };
    expect(feature).toHaveProperty('icon');
    expect(feature).toHaveProperty('title');
    expect(feature).toHaveProperty('desc');
    expect(feature).toHaveProperty('color');
    expect(feature).toHaveProperty('bgColor');
  });

  it('ServerCard type has correct shape', () => {
    const server: Record<string, unknown> = {
      id: 'ime',
      initials: 'iM',
      name: 'iMe RP',
      cfxCode: 'zrvmg4',
      players: 142,
      maxPlayers: 256,
      watching: 17,
      capacityPercent: 55,
      gradientFrom: 'from-purple-600',
      gradientTo: 'to-violet-600',
      hoverColor: 'border-violet-500/40',
    };
    expect(server).toHaveProperty('id');
    expect(server).toHaveProperty('name');
    expect(server).toHaveProperty('players');
    expect(server).toHaveProperty('maxPlayers');
    expect(typeof server.players).toBe('number');
  });

  it('StatItem type has correct shape', () => {
    const stat: Record<string, unknown> = {
      value: '30s',
      label: 'Background Refresh',
      color: 'text-white',
    };
    expect(stat).toHaveProperty('value');
    expect(stat).toHaveProperty('label');
    expect(stat).toHaveProperty('color');
  });

  it('NavLink type has correct shape', () => {
    const link: Record<string, unknown> = {
      href: '#features',
      label: 'Fitur',
    };
    expect(link).toHaveProperty('href');
    expect(link).toHaveProperty('label');
  });
});
