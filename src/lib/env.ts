
import { DISCORD_PERMISSIONS } from '../data/site';

export interface SiteEnv {
  discordClientId?: string;
  supportInvite?: string;
  analyticsToken?: string;
}

type EnvRecord = Record<string, string | undefined>;

/** Nama baru diutamakan; nama lama VITE_ tetap didukung agar deploy produksi tidak mati. */
export function readSiteEnv(env: EnvRecord): SiteEnv {
  return {
    discordClientId: env.PUBLIC_DISCORD_CLIENT_ID || env.VITE_DISCORD_CLIENT_ID || undefined,
    supportInvite: env.PUBLIC_DISCORD_SUPPORT_INVITE || env.VITE_DISCORD_SUPPORT_INVITE || undefined,
    analyticsToken: env.PUBLIC_CF_WEB_ANALYTICS_TOKEN || undefined,
  };
}

export function inviteUrl(clientId: string): string {
  const params = new URLSearchParams({
    client_id: clientId,
    permissions: DISCORD_PERMISSIONS,
    scope: 'bot applications.commands',
  });
  return `https://discord.com/oauth2/authorize?${params.toString()}`;
}

export function requireSiteEnv(env: SiteEnv, production: boolean): Required<Omit<SiteEnv, 'analyticsToken'>> & SiteEnv {
  if (production && (!env.discordClientId || !env.supportInvite)) {
    throw new Error(
      'Env wajib kosong: isi PUBLIC_DISCORD_CLIENT_ID dan PUBLIC_DISCORD_SUPPORT_INVITE ' +
        '(atau nama lama VITE_DISCORD_CLIENT_ID dan VITE_DISCORD_SUPPORT_INVITE) sebelum build produksi.',
    );
  }
  return {
    ...env,
    discordClientId: env.discordClientId ?? '000000000000000000',
    supportInvite: env.supportInvite ?? '#support',
  };
}

export function currentSiteEnv(): ReturnType<typeof requireSiteEnv> {
  const fromProcess = typeof process !== 'undefined' ? process.env : {};
  return requireSiteEnv(readSiteEnv({ ...fromProcess, ...import.meta.env }), import.meta.env.PROD);
}
