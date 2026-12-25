import { useEffect, useState } from "react";

type Status = { status: string; telegramConfigured: boolean; telegramConnected: boolean; message: string };

export default function App() {
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<Status | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function connectLocal() {
    setLoading(true); setError("");
    try {
      const response = await fetch("/api/status", { headers: { Authorization: `Bearer ${password}` } });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "تعذر الاتصال بالخادم");
      setStatus(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "حدث خطأ غير متوقع");
      setStatus(null);
    } finally { setLoading(false); }
  }

  useEffect(() => { document.documentElement.lang = "ar"; document.documentElement.dir = "rtl"; }, []);

  return <main className="shell">
    <aside className="rail"><div className="brand-mark">M</div><div className="rail-icon active">◫</div><div className="rail-icon">◎</div><div className="rail-icon">⚙</div><div className="rail-bottom">MV</div></aside>
    <section className="workspace">
      <header className="topbar"><div><div className="eyebrow">PRIVATE MESSAGING EXPERIENCE</div><h1>MUNYAR <span>TELEGRAM</span></h1></div><div className="online"><i/> وضع محلي</div></header>
      <section className="hero">
        <div className="hero-copy"><div className="pill">نسخة التطوير الأولى</div><h2>مراسلاتك،<br/><em>بأسلوبك الخاص.</em></h2><p>واجهة عربية جديدة، مصممة للهاتف أولاً. يتم تشغيل الخادم محلياً من Termux على جهازك.</p></div>
        <div className="orb"><div className="orb-core">M</div><span className="orbit o1">✦</span><span className="orbit o2">✧</span><span className="orbit o3">●</span></div>
      </section>
      <section className="connect-card">
        <div className="card-head"><div><div className="eyebrow">LOCAL SERVER ACCESS</div><h3>الاتصال بمساحة العمل</h3></div><div className="lock">⌑</div></div>
        <p className="muted">أدخل كلمة مرور الوصول التي وضعتها في ملف <code>.env</code> داخل Termux.</p>
        <div className="input-row"><input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="كلمة مرور الوصول المحلية" autoComplete="current-password"/><button onClick={connectLocal} disabled={loading || !password}>{loading ? "جارٍ الاتصال..." : "اتصال بالخادم"} <b>←</b></button></div>
        {error && <div className="error">{error}</div>}
        {status && <div className="status-panel"><div className="status-line"><span>الخادم المحلي</span><strong className="good">يعمل</strong></div><div className="status-line"><span>إعداد Telegram API</span><strong>{status.telegramConfigured ? "مُعدّ" : "غير مُعدّ"}</strong></div><div className="status-line"><span>اتصال Telegram</span><strong>لم يتم الربط بعد</strong></div><p>{status.message}</p></div>}
      </section>
      <footer><span>© 2026 MUNYAR TELEGRAM</span><span>خصوصيتك أولويتنا · تطوير محلي</span></footer>
    </section>
  </main>;
}
