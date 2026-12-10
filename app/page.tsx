"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowUpLeft,
  BadgeCheck,
  BookOpenCheck,
  Building2,
  ChartNoAxesCombined,
  CheckCircle2,
  FileCheck2,
  FileText,
  Fingerprint,
  Landmark,
  Menu,
  ShieldCheck,
  Sparkles,
  Wallet,
  X,
} from "lucide-react";

const features = [
  [
    BookOpenCheck,
    "اكتشاف التيسيرات",
    "تعرّف على التيسيرات المرتبطة بنوع نشاطك.",
  ],
  [BadgeCheck, "فحص الشروط", "مقارنة إجاباتك بقواعد محددة ومراجعة."],
  [FileText, "مذكرة مسببة", "افهم النتيجة وأسبابها ومصدرها القانوني."],
  [Wallet, "جواز التيسيرات", "تابع ما تم فحصه وما يحتاج إلى استكمال."],
  [FileCheck2, "فحص الجاهزية", "اعرف البيانات والمستندات التي قد تحتاج إليها."],
  [
    ChartNoAxesCombined,
    "ذكاء السياسات",
    "مؤشرات مجمعة لصانع القرار عن عوائق الوصول.",
  ],
] as const;

export default function Home() {
  const [modal, setModal] = useState(false);
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [menu, setMenu] = useState(false);

  const [activity, setActivity] = useState("");
  const [turnover, setTurnover] = useState("");
  const [registered, setRegistered] = useState("");
  const [records, setRecords] = useState("");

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
    if (step === 3) {
      setDone(true);
    } else {
      setStep(step + 1);
    }
  };

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#">
          <span className="mark">◈</span>
          <span>
            <b>
              ضَريبك <em>AI</em>
            </b>
            <small>Your Tax. Your Clarity.</small>
          </span>
        </a>
        <button className="menu" onClick={() => setMenu(!menu)}>
          {menu ? <X /> : <Menu />}
        </button>
        <nav className={menu ? "nav open" : "nav"}>
          <a href="#how">كيف تعمل المنصة</a>
          <a href="#features">الخدمات</a>
          <a href="#government">للجهات الحكومية</a>
          <a href="#about">عن ضَريبك</a>
        </nav>
        <button className="btn outline desktop" onClick={start}>
          ابدأ التقييم <ArrowLeft size={16} />
        </button>
      </header>

      <section className="hero">
        <div className="glow" />
        <div className="hero-copy">
          <div className="eyebrow">
            <Sparkles size={15} /> TAX RELIEF INTELLIGENCE PLATFORM
          </div>
          <h1>
            التيسير الضريبي
            <br />
            <span>لازم يوصل لصاحبه.</span>
          </h1>
          <p>
            ضَريبك AI يساعدك تفهم التيسيرات الضريبية ذات الصلة بنشاطك، وتعرف
            الشروط والمستندات والخطوات التالية — بدليل قانوني واضح.
          </p>
          <div className="actions">
            <button className="btn primary" onClick={start}>
              ابدأ تقييمك الاسترشادي <ArrowLeft size={18} />
            </button>
            <a className="btn ghost" href="#how">
              اكتشف كيف تعمل <ArrowUpLeft size={17} />
            </a>
          </div>
          <div className="trust">
            <span>
              <ShieldCheck /> مصادر قانونية موثقة
            </span>
            <span>
              <Fingerprint /> خصوصية بالتصميم
            </span>
            <span>
              <FileCheck2 /> نتائج قابلة للتفسير
            </span>
          </div>
        </div>

        <div className="visual">
          <div className="orbit o1" />
          <div className="orbit o2" />
          <div className="mock">
            <small>● تقييم استرشادي</small>
            <div className="mock-icon">
              <Landmark />
            </div>
            <h3>التيسير المناسب يبدأ بالفهم</h3>
            <p>إجاباتك ← شروط محددة ← نتيجة مفسرة</p>
            <div className="progress">
              <i />
            </div>
            <footer>
              المصدر القانوني <b>قابل للتتبع</b>
            </footer>
          </div>
          <div className="float f1">
            <CheckCircle2 /> نتيجة مفسرة
          </div>
          <div className="float f2">
            <BookOpenCheck /> سند قانوني
          </div>
        </div>

        <div className="hero-foot">
          01 / 04 <i /> من النص القانوني إلى استفادة مفهومة
        </div>
      </section>

      <section className="section white" id="how">
        <div className="heading">
          <label>THE CHALLENGE</label>
          <h2>
            التيسير موجود…
            <br />
            <span>لكن هل الممول قادر يوصل له؟</span>
          </h2>
          <p>
            وجود التيسير في القانون لا يعني بالضرورة أن المستفيد يعرفه أو يفهم
            شروطه أو يستطيع استكمال إجراءاته.
          </p>
        </div>
        <div className="four">
          {[
            [
              "01",
              "فجوة المعرفة",
              "مش عارف إن فيه تيسير ممكن يستفيد منه.",
            ],
            [
              "02",
              "فجوة الفهم",
              "النص القانوني صعب يتحول لخطوات واضحة.",
            ],
            [
              "03",
              "فجوة المستندات",
              "مش عارف إيه المطلوب وإيه اللي ناقصه.",
            ],
            [
              "04",
              "فجوة الإجراء",
              "مش واضح يبدأ منين أو يتابع إزاي.",
            ],
          ].map((x) => (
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
            من السؤال… <span>إلى الفهم والقرار الواعي</span>
          </h2>
          <p>
            رحلة مبسطة تربط بيانات الحالة بالقواعد القانونية المعتمدة، ثم تشرح
            النتيجة وحدودها.
          </p>
        </div>
        <div className="steps">
          {[
            ["01", "اكتشف", "حدد نوع نشاطك والتيسير محل الفحص."],
            ["02", "قيّم", "أجب عن أسئلة مرتبطة بشروط محددة."],
            ["03", "افهم", "اطلع على نتيجة مفسرة ومصدرها."],
            ["04", "استكمل", "تعرف على البيانات والمستندات الناقصة."],
          ].map((x) => (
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
            ست وحدات، <span>منظومة واحدة</span>
          </h2>
          <p>
            كل وحدة لها وظيفة واضحة، وتعمل ضمن رحلة واحدة للممول ورؤية مجمعة
            لصانع القرار.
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
            مش بس نساعد الممول…
            <br />
            <span>نساعد صانع القرار يسمع.</span>
          </h2>
          <p>
            من خلال مؤشرات إحصائية مجمعة، يمكن فهم أين يتعثر المستخدمون: هل لا
            يعرفون التيسير؟ هل لا يفهمون شرطًا؟ هل تنقصهم مستندات؟ أم لا
            يعرفون الإجراء التالي؟
          </p>
          <ul>
            <li>
              <CheckCircle2 /> قياس فجوة الوعي بالتيسيرات.
            </li>
            <li>
              <CheckCircle2 /> رصد الشروط والمستندات الأكثر تسببًا في التعثر.
            </li>
            <li>
              <CheckCircle2 /> دعم تطوير الرسائل الإرشادية وتجربة الوصول.
            </li>
          </ul>
        </div>
        <div className="dashboard">
          <div className="dash-title">
            ● لوحة مؤشرات تجريبية <small>بيانات توضيحية فقط</small>
          </div>
          <div className="metrics">
            <div>
              فجوة الوعي<b>—</b>
              <small>بانتظار بيانات فعلية</small>
            </div>
            <div>
              عوائق المستندات<b>—</b>
              <small>بانتظار بيانات فعلية</small>
            </div>
            <div>
              تعثر الإجراءات<b>—</b>
              <small>بانتظار بيانات فعلية</small>
            </div>
          </div>
          <div className="bars-title">
            أنواع العوائق الأكثر تكرارًا{" "}
            <small>رسم توضيحي بلا بيانات حقيقية</small>
          </div>
          <div className="bars">
            {[38, 64, 48, 82, 55, 32].map((n, i) => (
              <i key={i} style={{ height: n + "%" }} />
            ))}
          </div>
          <p className="privacy">
            <ShieldCheck /> لا تُعرض بيانات الأفراد؛ المؤشرات مجمعة مع ضوابط
            للخصوصية.
          </p>
        </div>
      </section>

      <section className="section white" id="about">
        <div className="heading center">
          <label>BUILT ON TRUST</label>
          <h2>
            الذكاء الاصطناعي <span>مش هو اللي بيحكم.</span>
          </h2>
          <p>
            الاستحقاق يُفحص من خلال قواعد قانونية محددة ومراجعة. دور الذكاء
            الاصطناعي هو تبسيط الشرح، لا اختراع حكم أو سند.
          </p>
        </div>
        <div className="four principles">
          {[
            [
              BookOpenCheck,
              "مصادر موثقة",
              "نصوص رسمية وقرارات مع تواريخ السريان والإصدارات.",
            ],
            [
              BadgeCheck,
              "قواعد قابلة للاختبار",
              "شروط واستثناءات واضحة ومراجعة بشرية.",
            ],
            [
              Sparkles,
              "لا تخمين",
              "عند نقص البيانات أو المصدر يمتنع النظام عن نتيجة جازمة.",
            ],
            [
              ShieldCheck,
              "خصوصية",
              "تقليل البيانات وعرض المؤشرات بصورة مجمعة.",
            ],
          ].map(([Icon, t, d]) => (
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
          خلّي التيسير يوصل
          <br />
          لصاحبه.
        </h2>
        <p>
          ابدأ بتقييم استرشادي تجريبي، واكتشف كيف يمكن تحويل النص الضريبي إلى
          فهم أوضح.
        </p>
        <button className="btn primary" onClick={start}>
          ابدأ التقييم <ArrowLeft />
        </button>
        <div>
          ضَريبك بيوصّل التيسير لصاحبه بدليل، وبيوصّل صوت الممول للجهة.
        </div>
      </section>

      <footer className="footer">
        <b>
          ضَريبك <em>AI</em>
        </b>
        <span>© 2026 DHARIBAK AI · نسخة تجريبية أولية</span>
        <a href="#">العودة للأعلى ↑</a>
      </footer>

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
                <label>تقييم استرشادي تجريبي</label>
                <div className="bar">
                  <i style={{ width: ((step + 1) / 4) * 100 + "%" }} />
                </div>
                <small>الخطوة {step + 1} من 4</small>
                <h2>
                  {
                    [
                      "بيانات النشاط",
                      "طبيعة النشاط",
                      "حجم الأعمال",
                      "الالتزام والسجلات",
                    ][step]
                  }
                </h2>

                {step === 0 && (
                  <>
                    <label>نوع النشاط</label>
                    <select
                      value={activity}
                      onChange={(e) => setActivity(e.target.value)}
                    >
                      <option value="">اختر نوع النشاط</option>
                      <option>تجاري</option>
                      <option>صناعي</option>
                      <option>مهني / استشاري</option>
                      <option>خدمي</option>
                      <option>أخرى</option>
                    </select>
                  </>
                )}

                {step === 1 && (
                  <>
                    <label>هل النشاط مسجل ضريبيًا؟</label>
                    <select
                      value={registered}
                      onChange={(e) => setRegistered(e.target.value)}
                    >
                      <option value="">اختر إجابة</option>
                      <option>نعم</option>
                      <option>لا</option>
                      <option>غير متأكد</option>
                    </select>
                  </>
                )}

                {step === 2 && (
                  <>
                    <label>رقم الأعمال السنوي التقريبي</label>
                    <select
                      value={turnover}
                      onChange={(e) => setTurnover(e.target.value)}
                    >
                      <option value="">اختر الشريحة</option>
                      <option>أقل من 500 ألف جنيه</option>
                      <option>500 ألف إلى 2 مليون</option>
                      <option>2 إلى 10 ملايين</option>
                      <option>10 إلى 20 مليونًا</option>
                      <option>أكثر من 20 مليونًا</option>
                      <option>لا أعرف</option>
                    </select>
                  </>
                )}

                {step === 3 && (
                  <>
                    <label>هل تحتفظ بسجلات ومستندات النشاط؟</label>
                    <select
                      value={records}
                      onChange={(e) => setRecords(e.target.value)}
                    >
                      <option value="">اختر إجابة</option>
                      <option>نعم، بانتظام</option>
                      <option>بعض السجلات فقط</option>
                      <option>لا</option>
                      <option>غير متأكد</option>
                    </select>
                    <p className="notice">
                      لا نطلب في هذه النسخة اسمك أو رقمك الضريبي أو بيانات
                      تعريفية.
                    </p>
                  </>
                )}

                <div className="modal-actions">
                  <button
                    className="btn outline"
                    onClick={() => (step === 0 ? setModal(false) : setStep(step - 1))}
                  >
                    السابق
                  </button>
                  <button className="btn primary" onClick={next}>
                    {step === 3 ? "عرض حالة الطلب" : "التالي"} <ArrowLeft />
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="result-icon">
                  <FileCheck2 />
                </div>
                <label>ملخص الطلب التجريبي</label>
                <h2>يلزم استكمال التحقق من القواعد المعتمدة</h2>
                <p>
                  تم استلام إجاباتك. هذه النسخة لا تطبق بعد قواعد قانونية
                  معتمدة، لذلك لا تصدر حكمًا بالأهلية أو عدمها.
                </p>
                <div className="notice">
                  تنبيه: هذه واجهة أولية للعرض فقط. لم يتم ربطها بمحرك تقييم
                  فعلي أو مصادر قانونية معتمدة. لا تعتمد عليها لاتخاذ قرار ضريبي.
                </div>
                <button
                  className="btn primary full"
                  onClick={() => setModal(false)}
                >
                  إغلاق
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
