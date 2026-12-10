"use client";

import { useEffect, useState } from "react";
import { createClient, User } from "@supabase/supabase-js";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  BadgeCheck,
  BookOpenCheck,
  ChartNoAxesCombined,
  CheckCircle2,
  Eye,
  EyeOff,
  FileCheck2,
  FileText,
  Fingerprint,
  Globe,
  Landmark,
  Lock,
  LogOut,
  Mail,
  Menu,
  ShieldCheck,
  Sparkles,
  UserCircle2,
  Wallet,
  X,
} from "lucide-react";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

const featuresAr = [
  [BookOpenCheck, "اكتشاف التيسيرات", "تعرّف على التيسيرات المرتبطة بنوع نشاطك."],
  [BadgeCheck, "فحص الشروط", "مقارنة إجاباتك بقواعد محددة ومراجعة."],
  [FileText, "مذكرة مسببة", "افهم النتيجة وأسبابها ومصدرها القانوني."],
  [Wallet, "جواز التيسيرات", "تابع ما تم فحصه وما يحتاج إلى استكمال."],
  [FileCheck2, "فحص الجاهزية", "اعرف البيانات والمستندات التي قد تحتاج إليها."],
  [ChartNoAxesCombined, "ذكاء السياسات", "مؤشرات مجمعة لصانع القرار عن عوائق الوصول."],
] as const;

const featuresEn = [
  [BookOpenCheck, "Relief Discovery", "Identify tax reliefs relevant to your business activity."],
  [BadgeCheck, "Eligibility Check", "Compare your answers against verified legal rules."],
  [FileText, "Reasoned Memo", "Understand the outcome, rationale, and legal citation."],
  [Wallet, "Relief Passport", "Track what has been assessed and what needs completion."],
  [FileCheck2, "Readiness Check", "Know the records and documents you may need."],
  [ChartNoAxesCombined, "Policy Intelligence", "Aggregated insights for policymakers on access barriers."],
] as const;

export default function Home() {
  const [lang, setLang] = useState<"ar" | "en">("en");
  const [modal, setModal] = useState(false);
  const [authModal, setAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [authMessage, setAuthMessage] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [menu, setMenu] = useState(false);

  const [activity, setActivity] = useState("");
  const [turnover, setTurnover] = useState("");
  const [registered, setRegistered] = useState("");
  const [records, setRecords] = useState("");

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getUser().then(({ data }) => setUser(data.user ?? null));
    const { data: listener } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    setAuthError("");
    setAuthMessage("");
    if (!supabase) {
      setAuthError(
        lang === "ar"
          ? "لم يتم ربط مفاتيح Supabase بعد في إعدادات Vercel."
          : "Supabase keys are not configured yet in Vercel."
      );
      return;
    }
    setAuthLoading(true);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
    setAuthLoading(false);
    if (error) setAuthError(error.message);
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setAuthMessage("");

    if (!email.trim() || !password.trim()) {
      setAuthError(
        lang === "ar"
          ? "يرجى إدخال البريد الإلكتروني وكلمة المرور."
          : "Please enter both your email address and password."
      );
      return;
    }

    if (!supabase) {
      setAuthError(
        lang === "ar"
          ? "لم يتم ربط مفاتيح Supabase بعد في إعدادات Vercel."
          : "Supabase keys are not configured yet in Vercel."
      );
      return;
    }

    setAuthLoading(true);
    if (authMode === "signin") {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      setAuthLoading(false);
      if (error) {
        setAuthError(error.message);
      } else {
        if (rememberMe) {
          localStorage.setItem("dharibak_remember_email", email.trim());
        }
        setAuthModal(false);
      }
    } else {
      const { error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
      });
      setAuthLoading(false);
      if (error) {
        setAuthError(error.message);
      } else {
        setAuthMessage(
          lang === "ar"
            ? "تم إرسال رابط تأكيد الحساب إلى بريدك الإلكتروني."
            : "A confirmation link has been sent to your email address."
        );
      }
    }
  };

  const handleForgotPassword = async () => {
    setAuthError("");
    setAuthMessage("");
    if (!email.trim()) {
      setAuthError(
        lang === "ar"
          ? "اكتب بريدك الإلكتروني أولاً لاستعادة كلمة المرور."
          : "Enter your email address first to reset your password."
      );
      return;
    }
    if (!supabase) {
      setAuthError(
        lang === "ar"
          ? "لم يتم ربط مفاتيح Supabase بعد في إعدادات Vercel."
          : "Supabase keys are not configured yet in Vercel."
      );
      return;
    }
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/auth/callback`,
    });
    if (error) setAuthError(error.message);
    else {
      setAuthMessage(
        lang === "ar"
          ? "تم إرسال تعليمات إعادة تعيين كلمة المرور إلى بريدك."
          : "Password reset instructions have been sent to your email."
      );
    }
  };

  const signOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setUser(null);
  };

  const start = () => {
    setStep(0);
    setDone(false);
    setActivity("");
    setTurnover("");
    setRegistered("");
    setRecords("");
    setModal(true);
  };

  const next = () => {
    if (step === 3) setDone(true);
    else setStep(step + 1);
  };

  const isAr = lang === "ar";
  const features = isAr ? featuresAr : featuresEn;
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#">
          <img src="/logo.svg" alt="Dharibak AI" />
          <span>
            <b>
              {isAr ? "ضَريبك" : "Dharibak"} <em>AI</em>
            </b>
            <small>Your Tax. Your Clarity.</small>
          </span>
        </a>

        <nav className={menu ? "nav open" : "nav"}>
          <a href="#how">{isAr ? "كيف تعمل المنصة" : "How It Works"}</a>
          <a href="#features">{isAr ? "الخدمات" : "Modules"}</a>
          <a href="#government">{isAr ? "للجهات الحكومية" : "For Government"}</a>
          <a href="#about">{isAr ? "عن ضَريبك" : "About"}</a>
        </nav>

        <div className="top-actions">
          <button
            className="lang"
            onClick={() => setLang(isAr ? "en" : "ar")}
            aria-label="Switch language"
          >
            <Globe size={15} /> {isAr ? "EN" : "العربية"}
          </button>

          {user ? (
            <div className="userbox">
              <UserCircle2 size={18} />
              <span>{user.email}</span>
              <button className="btn outline" onClick={signOut}>
                <LogOut size={14} /> {isAr ? "خروج" : "Out"}
              </button>
            </div>
          ) : (
            <button
              className="btn outline"
              onClick={() => {
                setAuthMode("signin");
                setAuthError("");
                setAuthMessage("");
                setAuthModal(true);
              }}
            >
              {isAr ? "دخول" : "Sign In"}
            </button>
          )}

          <button className="btn primary desktop" onClick={start}>
            {isAr ? "ابدأ التقييم" : "Start Check"} <ArrowIcon size={16} />
          </button>

          <button className="menu" onClick={() => setMenu(!menu)}>
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <section className="hero">
        <div className="glow" />
        <div className="hero-copy">
          <div className="eyebrow">
            <Sparkles size={15} /> TAX RELIEF INTELLIGENCE PLATFORM
          </div>
          <h1>
            {isAr ? (
              <>
                التيسير الضريبي
                <br />
                <span>لازم يوصل لصاحبه.</span>
              </>
            ) : (
              <>
                Tax Relief
                <br />
                <span>Should Reach Who Deserves It.</span>
              </>
            )}
          </h1>
          <p>
            {isAr
              ? "ضَريبك AI يساعدك تفهم التيسيرات الضريبية ذات الصلة بنشاطك، وتعرف الشروط والمستندات والخطوات التالية — بدليل قانوني واضح."
              : "Dharibak AI helps you understand tax reliefs relevant to your business, verify eligibility requirements, and prepare required documents with clear legal citations."}
          </p>
          <div className="actions">
            <button className="btn primary" onClick={start}>
              {isAr ? "ابدأ تقييمك الاسترشادي" : "Start Guided Assessment"}{" "}
              <ArrowIcon size={18} />
            </button>
            <a className="btn ghost" href="#how">
              {isAr ? "اكتشف كيف تعمل" : "See How It Works"} <ArrowUpLeft size={17} />
            </a>
          </div>
          <div className="trust">
            <span>
              <ShieldCheck /> {isAr ? "مصادر قانونية موثقة" : "Verified Legal Sources"}
            </span>
            <span>
              <Fingerprint /> {isAr ? "خصوصية بالتصميم" : "Privacy by Design"}
            </span>
            <span>
              <FileCheck2 /> {isAr ? "نتائج قابلة للتفسير" : "Explainable Results"}
            </span>
          </div>
        </div>

        <div className="visual">
          <div className="orbit o1" />
          <div className="orbit o2" />
          <div className="mock">
            <small>{isAr ? "● تقييم استرشادي" : "● Guided Assessment"}</small>
            <div className="mock-icon">
              <Landmark />
            </div>
            <h3>
              {isAr
                ? "التيسير المناسب يبدأ بالفهم"
                : "The Right Relief Starts With Clarity"}
            </h3>
            <p>
              {isAr
                ? "إجاباتك ← شروط محددة ← نتيجة مفسرة"
                : "Your inputs → Clear rules → Reasoned result"}
            </p>
            <div className="progress">
              <i />
            </div>
            <footer>
              {isAr ? "المصدر القانوني" : "Legal Source"}{" "}
              <b>{isAr ? "قابل للتتبع" : "Traceable"}</b>
            </footer>
          </div>
          <div className="float f1">
            <CheckCircle2 /> {isAr ? "نتيجة مفسرة" : "Explainable Output"}
          </div>
          <div className="float f2">
            <BookOpenCheck /> {isAr ? "سند قانوني" : "Legal Citation"}
          </div>
        </div>

        <div className="hero-foot">
          01 / 04 <i />{" "}
          {isAr
            ? "من النص القانوني إلى استفادة مفهومة"
            : "From Legal Text to Actionable Clarity"}
        </div>
      </section>

      <section className="section white" id="how">
        <div className="heading">
          <label>THE CHALLENGE</label>
          <h2>
            {isAr ? (
              <>
                التيسير موجود…
                <br />
                <span>لكن هل الممول قادر يوصل له؟</span>
              </>
            ) : (
              <>
                Relief Exists…
                <br />
                <span>Can Taxpayers Actually Reach It?</span>
              </>
            )}
          </h2>
          <p>
            {isAr
              ? "وجود التيسير في القانون لا يعني بالضرورة أن المستفيد يعرفه أو يفهم شروطه أو يستطيع استكمال إجراءاته."
              : "Having tax relief in legislation does not automatically mean eligible taxpayers know about it, understand its conditions, or complete its procedures."}
          </p>
        </div>
        <div className="four">
          {(isAr
            ? [
                ["01", "فجوة المعرفة", "مش عارف إن فيه تيسير ممكن يستفيد منه."],
                ["02", "فجوة الفهم", "النص القانوني صعب يتحول لخطوات واضحة."],
                ["03", "فجوة المستندات", "مش عارف إيه المطلوب وإيه اللي ناقصه."],
                ["04", "فجوة الإجراء", "مش واضح يبدأ منين أو يتابع إزاي."],
              ]
            : [
                ["01", "Awareness Gap", "Unaware that an applicable tax relief exists."],
                ["02", "Comprehension Gap", "Legal wording is hard to translate into steps."],
                ["03", "Documentation Gap", "Unclear which records are required or missing."],
                ["04", "Procedure Gap", "Uncertain where to start or how to follow up."],
              ]
          ).map((x) => (
            <article className="problem" key={x[0]}>
              <small>{x[0]}</small>
              <h3>{x[1]}</h3>
              <p>{x[2]}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section process">
        <div className="heading center">
          <label>THE DHARIBAK JOURNEY</label>
          <h2>
            {isAr ? (
              <>
                من السؤال… <span>إلى الفهم والقرار الواعي</span>
              </>
            ) : (
              <>
                From Question… <span>to Informed Decision</span>
              </>
            )}
          </h2>
          <p>
            {isAr
              ? "رحلة مبسطة تربط بيانات الحالة بالقواعد القانونية المعتمدة، ثم تشرح النتيجة وحدودها."
              : "A structured journey connecting case inputs to verified rules, explaining every outcome and its scope."}
          </p>
        </div>
        <div className="steps">
          {(isAr
            ? [
                ["01", "اكتشف", "حدد نوع نشاطك والتيسير محل الفحص."],
                ["02", "قيّم", "أجب عن أسئلة مرتبطة بشروط محددة."],
                ["03", "افهم", "اطلع على نتيجة مفسرة ومصدرها."],
                ["04", "استكمل", "تعرف على البيانات والمستندات الناقصة."],
              ]
            : [
                ["01", "Discover", "Select your activity type and target relief."],
                ["02", "Assess", "Answer questions mapped to specific criteria."],
                ["03", "Understand", "Review a reasoned outcome with citations."],
                ["04", "Complete", "Identify missing records and next steps."],
              ]
          ).map((x) => (
            <div key={x[0]}>
              <b>{x[0]}</b>
              <h3>{x[1]}</h3>
              <p>{x[2]}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="features">
        <div className="heading">
          <label>WHAT WE OFFER</label>
          <h2>
            {isAr ? (
              <>
                ست وحدات، <span>منظومة واحدة</span>
              </>
            ) : (
              <>
                Six Modules, <span>One System</span>
              </>
            )}
          </h2>
          <p>
            {isAr
              ? "كل وحدة لها وظيفة واضحة، وتعمل ضمن رحلة واحدة للممول ورؤية مجمعة لصانع القرار."
              : "Each module serves a clear purpose within one taxpayer journey and an aggregated view for policymakers."}
          </p>
        </div>
        <div className="feature-grid">
          {features.map(([Icon, title, desc], i) => (
            <article className="feature" key={title}>
              <div className="ico">
                <Icon />
              </div>
              <small>0{i + 1}</small>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section government" id="government">
        <div>
          <label>POLICY INTELLIGENCE</label>
          <h2>
            {isAr ? (
              <>
                مش بس نساعد الممول…
                <br />
                <span>نساعد صانع القرار يسمع.</span>
              </>
            ) : (
              <>
                Not Just Helping Taxpayers…
                <br />
                <span>Helping Policymakers Hear Them.</span>
              </>
            )}
          </h2>
          <p>
            {isAr
              ? "من خلال مؤشرات إحصائية مجمعة، يمكن فهم أين يتعثر المستخدمون: هل لا يعرفون التيسير؟ هل لا يفهمون شرطًا؟ هل تنقصهم مستندات؟ أم لا يعرفون الإجراء التالي؟"
              : "Aggregated statistical indicators reveal where users get stuck: lack of awareness, unclear conditions, missing documents, or procedural bottlenecks."}
          </p>
          <ul>
            <li>
              <CheckCircle2 />{" "}
              {isAr ? "قياس فجوة الوعي بالتيسيرات." : "Measure tax relief awareness gaps."}
            </li>
            <li>
              <CheckCircle2 />{" "}
              {isAr
                ? "رصد الشروط والمستندات الأكثر تسببًا في التعثر."
                : "Identify conditions and documents causing friction."}
            </li>
            <li>
              <CheckCircle2 />{" "}
              {isAr
                ? "دعم تطوير الرسائل الإرشادية وتجربة الوصول."
                : "Improve guidance messaging and access experience."}
            </li>
          </ul>
        </div>
        <div className="dashboard">
          <div className="dash-title">
            {isAr ? "● لوحة مؤشرات تجريبية" : "● Demo Policy Dashboard"}{" "}
            <small>{isAr ? "بيانات توضيحية فقط" : "Illustrative only"}</small>
          </div>
          <div className="metrics">
            <div>
              {isAr ? "فجوة الوعي" : "Awareness Gap"}
              <b>—</b>
              <small>{isAr ? "بانتظار بيانات فعلية" : "Awaiting live data"}</small>
            </div>
            <div>
              {isAr ? "عوائق المستندات" : "Document Friction"}
              <b>—</b>
              <small>{isAr ? "بانتظار بيانات فعلية" : "Awaiting live data"}</small>
            </div>
            <div>
              {isAr ? "تعثر الإجراءات" : "Process Drop-off"}
              <b>—</b>
              <small>{isAr ? "بانتظار بيانات فعلية" : "Awaiting live data"}</small>
            </div>
          </div>
          <div className="bars-title">
            {isAr ? "أنواع العوائق الأكثر تكرارًا" : "Most Frequent Access Barriers"}
            <small>{isAr ? "رسم توضيحي بلا بيانات حقيقية" : "Placeholder visualization"}</small>
          </div>
          <div className="bars">
            {[38, 64, 48, 82, 55, 32].map((n, i) => (
              <i key={i} style={{ height: n + "%" }} />
            ))}
          </div>
          <p className="privacy">
            <ShieldCheck />{" "}
            {isAr
              ? "لا تُعرض بيانات الأفراد؛ المؤشرات مجمعة مع ضوابط للخصوصية."
              : "No individual data is exposed; indicators are privacy-preserving aggregates."}
          </p>
        </div>
      </section>

      <section className="section white" id="about">
        <div className="heading center">
          <label>BUILT ON TRUST</label>
          <h2>
            {isAr ? (
              <>
                الذكاء الاصطناعي <span>مش هو اللي بيحكم.</span>
              </>
            ) : (
              <>
                AI <span>Does Not Make the Ruling.</span>
              </>
            )}
          </h2>
          <p>
            {isAr
              ? "الاستحقاق يُفحص من خلال قواعد قانونية محددة ومراجعة. دور الذكاء الاصطناعي هو تبسيط الشرح، لا اختراع حكم أو سند."
              : "Eligibility is evaluated through deterministic, reviewed legal rules. AI simplifies explanations—it never invents legal rulings or citations."}
          </p>
        </div>
        <div className="four principles">
          {(isAr
            ? [
                [BookOpenCheck, "مصادر موثقة", "نصوص رسمية وقرارات مع تواريخ السريان والإصدارات."],
                [BadgeCheck, "قواعد قابلة للاختبار", "شروط واستثناءات واضحة ومراجعة بشرية."],
                [Sparkles, "لا تخمين", "عند نقص البيانات أو المصدر يمتنع النظام عن نتيجة جازمة."],
                [ShieldCheck, "خصوصية", "تقليل البيانات وعرض المؤشرات بصورة مجمعة."],
              ]
            : [
                [BookOpenCheck, "Verified Sources", "Official statutes and decrees with effective dates."],
                [BadgeCheck, "Testable Rules", "Explicit conditions, exceptions, and human review."],
                [Sparkles, "Zero Guesswork", "Withholds definitive rulings when data or sources are incomplete."],
                [ShieldCheck, "Privacy First", "Data minimization and aggregated policy metrics."],
              ]
          ).map(([Icon, t, d]) => (
            <article key={t as string}>
              <Icon />
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cta">
        <label>YOUR TAX. YOUR CLARITY.</label>
        <h2>
          {isAr ? (
            <>
              خلّي التيسير يوصل
              <br />
              لصاحبه.
            </>
          ) : (
            <>
              Let Tax Relief Reach
              <br />
              Its Rightful Beneficiary.
            </>
          )}
        </h2>
        <p>
          {isAr
            ? "ابدأ بتقييم استرشادي تجريبي، واكتشف كيف يمكن تحويل النص الضريبي إلى فهم أوضح."
            : "Start a guided pilot assessment and see how tax legislation becomes clear, actionable steps."}
        </p>
        <button className="btn primary" onClick={start}>
          {isAr ? "ابدأ التقييم" : "Start Assessment"} <ArrowIcon />
        </button>
        <div>
          {isAr
            ? "ضَريبك بيوصّل التيسير لصاحبه بدليل، وبيوصّل صوت الممول للجهة."
            : "Dharibak connects taxpayers to evidence-backed relief, and policymakers to real friction insights."}
        </div>
      </section>

      <footer className="footer">
        <b>
          {isAr ? "ضَريبك" : "Dharibak"} <em>AI</em>
        </b>
        <span>© 2026 DHARIBAK AI · {isAr ? "نسخة تجريبية أولية" : "Early Pilot Version"}</span>
        <a href="#">{isAr ? "العودة للأعلى ↑" : "Back to top ↑"}</a>
      </footer>

      {authModal && (
        <div
          className="backdrop"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setAuthModal(false);
          }}
        >
          <div className="modal auth-modal">
            <button className="close" onClick={() => setAuthModal(false)}>
              <X />
            </button>

            <div className="lang-switcher-row">
              <button
                type="button"
                className={`lang-pill ${lang === "ar" ? "active" : ""}`}
                onClick={() => setLang("ar")}
              >
                <span>العربية</span>
                <span className="flag-badge" aria-hidden="true">🇪🇬</span>
              </button>
              <button
                type="button"
                className={`lang-pill ${lang === "en" ? "active" : ""}`}
                onClick={() => setLang("en")}
              >
                <span>English</span>
                <span className="flag-badge" aria-hidden="true">🇬🇧</span>
              </button>
            </div>

            <img src="/logo.svg" alt="Dharibak AI" className="auth-logo" />

            <h2>
              {authMode === "signin"
                ? isAr
                  ? "مرحبًا بعودتك"
                  : "Welcome Back"
                : isAr
                ? "إنشاء حساب جديد"
                : "Create Account"}
            </h2>
            <p>
              {isAr
                ? "سجّل الدخول للمتابعة إلى ضَريبك AI"
                : "Sign in to continue to Dharibak AI"}
            </p>

            {authError && <div className="notice error">{authError}</div>}
            {authMessage && <div className="notice">{authMessage}</div>}

            <button
              type="button"
              className="btn full google-btn"
              onClick={signInWithGoogle}
              disabled={authLoading}
            >
              <span className="google-g">G</span>
              {isAr ? "المتابعة باستخدام Google" : "Continue with Google"}
            </button>

            <div className="auth-divider">
              <span>{isAr ? "أو" : "or"}</span>
            </div>

            <form className="auth-form" onSubmit={handleEmailAuth}>
              <div className="input-box">
                <Mail size={16} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={isAr ? "البريد الإلكتروني" : "Email Address"}
                  autoComplete="email"
                />
              </div>

              <div className="input-box">
                <Lock size={16} />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={isAr ? "كلمة المرور" : "Password"}
                  autoComplete={authMode === "signin" ? "current-password" : "new-password"}
                />
                <button
                  type="button"
                  className="eye-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>

              {authMode === "signin" && (
                <div className="auth-meta-row">
                  <label className="remember-check">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                    />
                    <span>{isAr ? "تذكرني" : "Remember me"}</span>
                  </label>
                  <button
                    type="button"
                    className="link-btn"
                    onClick={handleForgotPassword}
                  >
                    {isAr ? "نسيت كلمة المرور؟" : "Forgot password?"}
                  </button>
                </div>
              )}

              <button
                type="submit"
                className="btn full navy-submit-btn"
                disabled={authLoading}
              >
                {authLoading
                  ? isAr
                    ? "جاري المعالجة..."
                    : "Processing..."
                  : authMode === "signin"
                  ? isAr
                    ? "تسجيل الدخول"
                    : "Sign In"
                  : isAr
                  ? "إنشاء حساب"
                  : "Sign Up"}
              </button>
            </form>

            <div className="auth-switch-footer">
              {authMode === "signin" ? (
                <>
                  {isAr ? "ليس لديك حساب؟" : "Don’t have an account?"}{" "}
                  <button
                    type="button"
                    className="link-btn bold"
                    onClick={() => {
                      setAuthMode("signup");
                      setAuthError("");
                      setAuthMessage("");
                    }}
                  >
                    {isAr ? "إنشاء حساب" : "Sign Up"}
                  </button>
                </>
              ) : (
                <>
                  {isAr ? "لديك حساب بالفعل؟" : "Already have an account?"}{" "}
                  <button
                    type="button"
                    className="link-btn bold"
                    onClick={() => {
                      setAuthMode("signin");
                      setAuthError("");
                      setAuthMessage("");
                    }}
                  >
                    {isAr ? "تسجيل الدخول" : "Sign In"}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {modal && (
        <div
          className="backdrop"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setModal(false);
          }}
        >
          <div className="modal">
            <button className="close" onClick={() => setModal(false)}>
              <X />
            </button>
            {!done ? (
              <>
                <label>{isAr ? "تقييم استرشادي تجريبي" : "Guided Pilot Assessment"}</label>
                <div className="bar">
                  <i style={{ width: ((step + 1) / 4) * 100 + "%" }} />
                </div>
                <small>
                  {isAr ? `الخطوة ${step + 1} من 4` : `Step ${step + 1} of 4`}
                </small>
                <h2>
                  {
                    (isAr
                      ? ["بيانات النشاط", "طبيعة النشاط", "حجم الأعمال", "الالتزام والسجلات"]
                      : ["Business Profile", "Registration Status", "Annual Turnover", "Compliance & Records"])[step]
                  }
                </h2>

                {step === 0 && (
                  <>
                    <label>{isAr ? "نوع النشاط" : "Activity Type"}</label>
                    <select value={activity} onChange={(e) => setActivity(e.target.value)}>
                      <option value="">{isAr ? "اختر نوع النشاط" : "Select activity type"}</option>
                      <option>{isAr ? "تجاري" : "Commercial"}</option>
                      <option>{isAr ? "صناعي" : "Industrial"}</option>
                      <option>{isAr ? "مهني / استشاري" : "Professional / Consulting"}</option>
                      <option>{isAr ? "خدمي" : "Services"}</option>
                      <option>{isAr ? "أخرى" : "Other"}</option>
                    </select>
                  </>
                )}

                {step === 1 && (
                  <>
                    <label>
                      {isAr ? "هل النشاط مسجل ضريبيًا؟" : "Is the business tax-registered?"}
                    </label>
                    <select value={registered} onChange={(e) => setRegistered(e.target.value)}>
                      <option value="">{isAr ? "اختر إجابة" : "Select an option"}</option>
                      <option>{isAr ? "نعم" : "Yes"}</option>
                      <option>{isAr ? "لا" : "No"}</option>
                      <option>{isAr ? "غير متأكد" : "Not sure"}</option>
                    </select>
                  </>
                )}

                {step === 2 && (
                  <>
                    <label>{isAr ? "رقم الأعمال السنوي التقريبي" : "Estimated Annual Turnover"}</label>
                    <select value={turnover} onChange={(e) => setTurnover(e.target.value)}>
                      <option value="">{isAr ? "اختر الشريحة" : "Select bracket"}</option>
                      <option>{isAr ? "أقل من 500 ألف جنيه" : "Under EGP 500K"}</option>
                      <option>{isAr ? "500 ألف إلى 2 مليون" : "EGP 500K – 2M"}</option>
                      <option>{isAr ? "2 إلى 10 ملايين" : "EGP 2M – 10M"}</option>
                      <option>{isAr ? "10 إلى 20 مليونًا" : "EGP 10M – 20M"}</option>
                      <option>{isAr ? "أكثر من 20 مليونًا" : "Over EGP 20M"}</option>
                      <option>{isAr ? "لا أعرف" : "Unknown"}</option>
                    </select>
                  </>
                )}

                {step === 3 && (
                  <>
                    <label>
                      {isAr
                        ? "هل تحتفظ بسجلات ومستندات النشاط؟"
                        : "Do you maintain business records?"}
                    </label>
                    <select value={records} onChange={(e) => setRecords(e.target.value)}>
                      <option value="">{isAr ? "اختر إجابة" : "Select an option"}</option>
                      <option>{isAr ? "نعم، بانتظام" : "Yes, regularly"}</option>
                      <option>{isAr ? "بعض السجلات فقط" : "Partial records only"}</option>
                      <option>{isAr ? "لا" : "No"}</option>
                      <option>{isAr ? "غير متأكد" : "Not sure"}</option>
                    </select>
                    <p className="notice">
                      {isAr
                        ? "لا نطلب في هذه النسخة اسمك أو رقمك الضريبي أو بيانات تعريفية."
                        : "This pilot version does not request your name, tax ID, or personal identifiers."}
                    </p>
                  </>
                )}

                <div className="modal-actions">
                  <button
                    className="btn outline"
                    onClick={() => (step === 0 ? setModal(false) : setStep(step - 1))}
                  >
                    {isAr ? "السابق" : "Back"}
                  </button>
                  <button className="btn primary" onClick={next}>
                    {step === 3
                      ? isAr
                        ? "عرض حالة الطلب"
                        : "View Summary"
                      : isAr
                      ? "التالي"
                      : "Next"}{" "}
                    <ArrowIcon />
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="result-icon">
                  <FileCheck2 />
                </div>
                <label>{isAr ? "ملخص الطلب التجريبي" : "Pilot Request Summary"}</label>
                <h2>
                  {isAr
                    ? "يلزم استكمال التحقق من القواعد المعتمدة"
                    : "Verified Legal Rule Check Required"}
                </h2>
                <p>
                  {isAr
                    ? "تم استلام إجاباتك. هذه النسخة لا تطبق بعد قواعد قانونية معتمدة، لذلك لا تصدر حكمًا بالأهلية أو عدمها."
                    : "Your responses have been recorded. This pilot interface does not yet apply binding legal rules and does not issue eligibility rulings."}
                </p>
                <div className="notice">
                  {isAr
                    ? "تنبيه: هذه واجهة أولية للعرض فقط. لم يتم ربطها بمحرك تقييم فعلي أو مصادر قانونية معتمدة. لا تعتمد عليها لاتخاذ قرار ضريبي."
                    : "Notice: This is an early preview interface not yet connected to a live legal evaluation engine. Do not rely on it for tax decisions."}
                </div>
                <button className="btn primary full" onClick={() => setModal(false)}>
                  {isAr ? "إغلاق" : "Close"}
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
