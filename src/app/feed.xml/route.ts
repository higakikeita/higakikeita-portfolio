const SITE = "https://higakikeita-portfolio.vercel.app";

const items = [
  {
    title: "AIエージェントに本番を任せられるか 〜ランタイムから考える、AI時代のセキュリティ〜",
    link: "https://speakerdeck.com/keitah/1214-ai-ejento-ni-honban-o-makaserareru-ka-toudan-shiryou-shuusei-higaki",
    date: "2026-12-14",
    description: "OpenShift Lounge登壇。AIエージェントが本番環境を操作したとき、実際に何を実行し、どこへ通信し、どのファイルに触れたのかをランタイムで捉える考え方を、OpenShiftなどのKubernetes環境を例に解説。",
  },
  {
    title: "OWASP AI Agentic Top10に準拠するクラウドネイティブなガードレールの実践",
    link: "https://speakerdeck.com/keitah/cndw2026-agentic-guardrails",
    date: "2026-11-18",
    description: "CloudNative Days Winter 2026登壇。OWASP AI Agentic Top 10に準拠したクラウドネイティブなガードレールの実践。",
  },
  {
    title: "Talks & Speaking",
    link: `${SITE}/talks`,
    date: "2026-12-14",
    description: "Conference talks, workshops, and technical demonstrations by Keita Higaki.",
  },
  {
    title: "Publications",
    link: `${SITE}/publications`,
    date: "2026-12-14",
    description: "Books and technical publications by Keita Higaki.",
  },
];

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function GET() {
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Keita Higaki - Talks &amp; Publications</title>
    <link>${SITE}/</link>
    <description>Cloud and Kubernetes runtime security, AI agent security - talks and publications by Keita Higaki.</description>
    <language>ja</language>
${items
  .map(
    (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.link)}</link>
      <guid isPermaLink="true">${escapeXml(item.link)}</guid>
      <pubDate>${new Date(`${item.date}T00:00:00+09:00`).toUTCString()}</pubDate>
      <description>${escapeXml(item.description)}</description>
    </item>`,
  )
  .join("\n")}
  </channel>
</rss>`;

  return new Response(body, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
