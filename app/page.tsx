export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Content Moderation
        </span>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Detect Suspicious Voting Patterns
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          VoteGuard monitors upvote timing, velocity, and user behavior across Reddit, Hacker News, and more — flagging manipulated posts before they game the algorithm.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Detecting — $15/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">Cancel anytime. Works on Chrome &amp; Firefox.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-3 gap-4 mb-20">
        {[
          { icon: "⚡", label: "Real-time alerts", desc: "Instant flags as suspicious patterns emerge" },
          { icon: "🧠", label: "ML analysis", desc: "Trained on millions of known manipulation cases" },
          { icon: "🛡️", label: "Multi-platform", desc: "Reddit, HN, Product Hunt, and more" }
        ].map((f) => (
          <div key={f.label} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5 text-center">
            <div className="text-2xl mb-2">{f.icon}</div>
            <div className="text-white font-semibold text-sm mb-1">{f.label}</div>
            <div className="text-[#8b949e] text-xs">{f.desc}</div>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$15</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Browser extension (Chrome + Firefox)",
              "ML-powered vote pattern analysis",
              "Web dashboard with flagged posts",
              "Moderation action tools",
              "Unlimited platform monitoring",
              "Priority email support"
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors text-sm"
          >
            Get VoteGuard
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does VoteGuard detect manipulation?",
              a: "Our ML model analyzes vote velocity, timing intervals, account age patterns, and behavioral fingerprints to score each post's authenticity in real time."
            },
            {
              q: "Which platforms are supported?",
              a: "Reddit and Hacker News are fully supported today. Product Hunt and Lobsters support are in active development and coming soon."
            },
            {
              q: "Is my browsing data kept private?",
              a: "Only public voting metadata is analyzed — never your personal activity. All data is encrypted in transit and we never sell or share your information."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-white font-semibold text-sm mb-2">{item.q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs border-t border-[#30363d] pt-8">
        &copy; {new Date().getFullYear()} VoteGuard. Built for community moderators and platform integrity teams.
      </footer>
    </main>
  );
}
