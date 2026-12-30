import Link from "next/link";

interface Talk {
  title: string;
  event: string;
  date: string;
  type: "Conference" | "Lightning Talk" | "Workshop" | "Booth" | "Webinar";
  description: string;
  slides?: string;
  video?: string;
}

const talks: Talk[] = [
  {
    title: "AIエージェントに本番を任せられるか 〜ランタイムから考える、AI時代のセキュリティ〜",
    event: "OpenShift Lounge",
    date: "2026-12",
    type: "Conference",
    description: "AIエージェントが本番環境を操作したとき、実際に何を実行し、どこへ通信し、どのファイルに触れたのかをランタイムで捉える考え方を、OpenShiftなどのKubernetes環境を例に解説。",
    slides: "https://speakerdeck.com/keitah/1214-ai-ejento-ni-honban-o-makaserareru-ka-toudan-shiryou-shuusei-higaki"
  },
  {
    title: "その構成図に、AIエージェントは描かれていますか？",
    event: "アーキテクチャカンファレンス2026",
    date: "2026-11",
    type: "Conference",
    description: "AIエージェントをアーキテクチャの一部として描き、権限と実行の設計を構成図の段階から考える。",
    slides: "https://speakerdeck.com/keitah/archconf2026-sono-kouseizu-ni-ai-ejento-ha-egakare-te-imasu-ka-v43-2"
  },
  {
    title: "OWASP AI Agentic Top10に準拠するクラウドネイティブなガードレールの実践",
    event: "CloudNative Days Winter 2026",
    date: "2026-11",
    type: "Conference",
    description: "OWASP AI Agentic Top 10に準拠したクラウドネイティブなガードレールの実践。AIエージェントの権限と実行をどう設計し、検知・防御するか。",
    slides: "https://speakerdeck.com/keitah/cndw2026-agentic-guardrails"
  },
  {
    title: "AIエージェントの一手は誰も見ていない",
    event: "ServerlessDays Tokyo 2026",
    date: "2026-09",
    type: "Conference",
    description: "Falco拡張OSS PremptiとeBPFでサーバーレス実行基盤を二層防御する。AIエージェントの実行をランタイムで観測・検知するアプローチ。",
    slides: "https://speakerdeck.com/keitah/ai-ejento-no-ichite-ha-dare-mo-mi-te-inai-falco-kakuchou-oss-prempti-to-ebpf-de-saba-resu-jikkou-kiban-o-nisou-bougyo-suru"
  },
  {
    title: "Your AI Agent Will Be Prompt-Injected",
    event: "OWASP NZ Day 2026",
    date: "2026-09",
    type: "Conference",
    description: "Runtime detection and defense for MCP-based systems. AI agent security is a problem of authority and execution design, not model judgment.",
    slides: "https://speakerdeck.com/keitah/your-ai-agent-will-be-prompt-injected-runtime-detection-and-defense-for-mcp-based-systems"
  },
  {
    title: "Live Demo: Event-Driven Terraform Drift Detection With Falco",
    event: "Open Source Summit Korea 2026",
    date: "2026-08",
    type: "Conference",
    description: "TFDrift-Falcoによるイベント駆動型Terraformドリフト検知のライブデモ。IaCを経由しない手動変更をFalcoでリアルタイムに検知する。",
    slides: "https://osskorea2026.sched.com/event/2P8Ir"
  },
  {
    title: "SREはどこまでやるのか？",
    event: "SRE NEXT 2026",
    date: "2026-07",
    type: "Conference",
    description: "セキュリティの民主化時代の運用再設計とライフサイクル。SREとセキュリティの境界をどう引くか。",
    slides: "https://speakerdeck.com/keitah/sre-ha-doko-made-yaru-no-ka-sekyuriti-no-minshuka-jidai-no-unyou-saisekkei-raifusaikuru"
  },
  {
    title: "AI時代のゼロデイ時代に備える ーDevSecOpsからRuntime防御へー",
    event: "AWS Summit Japan 2026",
    date: "2026-06",
    type: "Lightning Talk",
    description: "AI時代のゼロデイに備え、DevSecOpsからランタイム防御までをつなぐ実践。",
    slides: "https://speakerdeck.com/keitah/sysdig-lt-aws-summit-2026-ver6-dot-1-fix2"
  },
  {
    title: "Build・Ship・Runで考えるサプライチェーン防御",
    event: "Findy connpass",
    date: "2026-06",
    type: "Webinar",
    description: "Build・Ship・Runの各フェーズで考えるソフトウェアサプライチェーン防御の実践。",
    slides: "https://findy.connpass.com/event/392431/"
  },
  {
    title: "AIセキュリティの最前線 みんなの銀行とSysdigが実現する自律型クラウド防御",
    event: "AI Security Conference 2026",
    date: "2026-01",
    type: "Conference",
    description: "ファインディ株式会社が主催するAI時代のセキュリティカンファレンス。AI活用が当たり前になった時代における組織のセキュリティ戦略について、最新の事例と知見を共有。",
    slides: "https://ai-security-con.findy-tools.io/2026/timetable"
  },
  {
    title: "Google Cloud で目指すクラウド二刀流エンジニア講座",
    event: "Google Cloud Official Event",
    date: "2025-06",
    type: "Webinar",
    description: "Google Cloud公式イベントにゲストスピーカーとして登壇。AWSとGoogle Cloudの両方を使いこなす「二刀流エンジニア」を目指すための講座。マルチクラウド環境での実践的なノウハウを共有。",
    slides: "https://cloudpack.jp/info/20250523-2.html"
  },
  {
    title: "マルチクラウド環境におけるコスト最適化持続的サイクルの構築",
    event: "ServerlessDays Tokyo 2024",
    date: "2024-10",
    type: "Conference",
    description: "マルチクラウド（Google Cloud・AWS）環境での継続的なコスト最適化戦略を解説。サーバーレスアーキテクチャへの移行事例、技術選定の根拠、実装詳細、利用予測、予算計画について、実際のケーススタディを交えて発表。FinOpsの実践的な要素についても、チームの経験をもとに共有。",
    slides: "https://tokyo.serverlessdays.io/2024/speakers/detail-higaki.html"
  },
  {
    title: "Google Cloud Best Practiceに学ぶ持続的コスト最適化サイクルの実践",
    event: "iret・Google Cloud共催セミナー#6",
    date: "2025-02",
    type: "Webinar",
    description: "Google Cloud Best Practiceに学ぶ持続的コスト最適化サイクルの実践。",
    slides: "https://iret.media/145365"
  },
];

const typeColors = {
  "Conference": "bg-purple-600",
  "Lightning Talk": "bg-blue-600",
  "Workshop": "bg-green-600",
  "Booth": "bg-orange-600",
  "Webinar": "bg-pink-600",
};

export default function Talks() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-sm z-50 border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="text-xl font-bold text-white hover:text-blue-400 transition">
              Keita Higaki
            </Link>
            <div className="flex gap-6">
              <Link href="/#about" className="text-slate-300 hover:text-white transition">About</Link>
              <Link href="/publications" className="text-slate-300 hover:text-white transition">Publications</Link>
              <Link href="/talks" className="text-white font-semibold">Talks</Link>
              <Link href="/projects" className="text-slate-300 hover:text-white transition">Projects</Link>
              <Link href="/articles" className="text-slate-300 hover:text-white transition">Articles</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-5xl font-bold text-white mb-4">Talks & Speaking</h1>
          <p className="text-xl text-slate-300 mb-12">Conference talks, workshops, and technical demonstrations</p>

          {talks.length === 0 ? (
            <div className="bg-slate-800 p-8 rounded-lg text-center">
              <p className="text-slate-400">Speaking engagements will be added soon. Stay tuned!</p>
            </div>
          ) : (
            <div className="space-y-8">
              {talks.map((talk, index) => (
                <div key={index} className="bg-slate-800 p-8 rounded-lg hover:bg-slate-700 transition">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className={`px-3 py-1 ${typeColors[talk.type]} text-white text-sm rounded-full`}>
                          {talk.type}
                        </span>
                        <span className="text-slate-400 text-sm">{talk.date}</span>
                      </div>
                      <h2 className="text-2xl font-bold text-white mb-2">{talk.title}</h2>
                      <p className="text-blue-400 font-semibold mb-2">{talk.event}</p>
                    </div>
                    <span className="text-4xl">🎤</span>
                  </div>
                  <p className="text-slate-300 mb-4">{talk.description}</p>
                  <div className="flex gap-3">
                    {talk.slides && (
                      <a
                        href={talk.slides}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded transition"
                      >
                        View Slides →
                      </a>
                    )}
                    {talk.video && (
                      <a
                        href={talk.video}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded transition"
                      >
                        Watch Video →
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
