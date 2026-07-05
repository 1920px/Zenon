import { Helmet } from 'react-helmet-async';

export function Seo() {
  return (
    <Helmet>
      <html lang="id" />
      <title>Zenon 5M - FiveM Player Monitor Discord Bot</title>
      <meta
        name="description"
        content="Discord Bot paling canggih untuk FiveM. Multi-server, notifikasi DM otomatis, session duration, whitelist system, dan banyak fitur premium lainnya."
      />
      <meta property="og:title" content="Zenon 5M - FiveM Player Monitor Discord Bot" />
      <meta
        property="og:description"
        content="Discord Bot paling canggih untuk FiveM. Multi-server, notifikasi DM otomatis, session duration, whitelist system."
      />
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://github.com/1920px/Zenon-5M" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Zenon 5M - FiveM Player Monitor Discord Bot" />
      <meta
        name="twitter:description"
        content="Discord Bot paling canggih untuk FiveM. Notifikasi DM otomatis, session duration, whitelist system."
      />
    </Helmet>
  );
}
