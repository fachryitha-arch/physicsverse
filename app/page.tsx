 "use client";

import { useMemo, useState } from "react";

const lessons = [
  { n: "01", title: "Hukum Ohm", tag: "Listrik Dinamis", time: "12 menit", desc: "Memahami hubungan antara tegangan, arus, dan hambatan dalam suatu rangkaian listrik.", icon: "⚡" },
  { n: "02", title: "Gerak Lurus", tag: "Mekanika", time: "15 menit", desc: "Mengenal posisi, perpindahan, kecepatan, dan percepatan melalui contoh sehari-hari.", icon: "🚀" },
  { n: "03", title: "Hukum Newton", tag: "Mekanika", time: "18 menit", desc: "Menjelajahi hubungan gaya dan gerak melalui tiga hukum Newton.", icon: "🪐" },
];

const questions = [
  { q: "Jika tegangan 12 V dan hambatan 4 Ω, berapakah kuat arusnya?", a: ["2 A", "3 A", "4 A", "48 A"], correct: 1, explain: "Hukum Ohm: I = V/R = 12/4 = 3 A." },
  { q: "Satuan SI untuk hambatan listrik adalah ...", a: ["Ampere", "Volt", "Ohm", "Watt"], correct: 2, explain: "Hambatan listrik diukur dalam ohm (Ω)." },
  { q: "Jika hambatan tetap dan tegangan diperbesar, arus akan ...", a: ["Mengecil", "Tetap", "Membesar", "Menjadi nol"], correct: 2, explain: "Menurut I = V/R, arus berbanding lurus dengan tegangan." },
];

export default function Home() {
  const [voltage, setVoltage] = useState(12);
  const [resistance, setResistance] = useState(4);
  const [answers, setAnswers] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const current = useMemo(() => voltage / resistance, [voltage, resistance]);
  const score = questions.filter((q, i) => answers[i] === q.correct).length;

  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#"><span className="brand-mark">✳</span> physics<span>verse</span></a>
        <div className="nav-links">
          <button onClick={() => go("materi")}>Materi</button>
          <button onClick={() => go("lab")}>Virtual Lab</button>
          <button onClick={() => go("video")}>Video</button>
          <button onClick={() => go("kuis")}>Kuis</button>
        </div>
        <button className="nav-cta" onClick={() => go("materi")}>Mulai belajar <span>↗</span></button>
      </nav>

      <section className="hero">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse" /> DIGITAL PHYSICS LEARNING SPACE</div>
            <h1>Fisika jadi lebih<br /><em>hidup</em> saat kamu<br />menjelajahinya.</h1>
            <p className="hero-desc">Bukan sekadar menghafal rumus. Pahami konsep, coba eksperimen, dan temukan bagaimana fisika bekerja di sekitar kita.</p>
            <div className="hero-actions">
              <button className="button-primary" onClick={() => go("materi")}>Jelajahi materi <span>↗</span></button>
              <button className="button-ghost" onClick={() => go("lab")}><span className="play">▶</span> Coba simulasi</button>
            </div>
            <div className="hero-note"><div className="avatar-stack"><b>Φ</b><b>λ</b><b>Ω</b></div><span>Belajar. Bereksperimen. Memahami.</span></div>
          </div>
          <div className="hero-art">
            <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
            <div className="planet"><div className="planet-shine"></div><div className="planet-ring"></div></div>
            <div className="float-card card-top"><span className="mini-icon">∿</span><div><small>WAVE FREQUENCY</small><strong>440 <i>Hz</i></strong></div></div>
            <div className="float-card card-bottom"><span className="mini-icon yellow">ϟ</span><div><small>ENERGY LEVEL</small><strong>98.6 <i>%</i></strong></div></div>
            <div className="formula formula-one">F = m · a</div><div className="formula formula-two">E = mc²</div>
            <span className="spark spark-a">✳</span><span className="spark spark-b">✦</span>
          </div>
        </div>
        <div className="hero-bottom"><span>01 / EXPLORE THE UNSEEN</span><span>SCROLL TO DISCOVER ↓</span></div>
      </section>

      <section className="stats">
        <div><strong>01</strong><span>Belajar konsep</span></div><div><strong>02</strong><span>Eksplorasi visual</span></div><div><strong>03</strong><span>Uji pemahaman</span></div><div className="stats-quote">“The important thing is to never stop questioning.” <b>— Albert Einstein</b></div>
      </section>

      <section className="section lessons-section" id="materi">
        <div className="section-heading"><div><div className="eyebrow dark">YOUR LEARNING JOURNEY</div><h2>Mulai dari rasa<br /><em>ingin tahu.</em></h2></div><p>Pelajari konsep dasar fisika dengan penjelasan ringkas dan contoh yang dekat dengan kehidupan sehari-hari.</p></div>
        <div className="lesson-grid">
          {lessons.map((lesson) => <article className="lesson-card" key={lesson.n}>
            <div className="lesson-top"><span className="lesson-icon">{lesson.icon}</span><span className="lesson-number">{lesson.n} / 03</span></div>
            <div className="lesson-tag">{lesson.tag} · {lesson.time}</div><h3>{lesson.title}</h3><p>{lesson.desc}</p>
            <button className="text-link" onClick={() => go(lesson.n === "01" ? "lab" : "video")}>Pelajari konsep <span>↗</span></button>
          </article>)}
        </div>
      </section>

      <section className="lab-section" id="lab">
        <div className="lab-wrap">
          <div className="lab-intro"><div className="eyebrow"><span className="pulse" /> INTERACTIVE EXPERIMENT</div><h2>Masuk ke<br /><em>laboratorium.</em></h2><p>Ubah nilai tegangan dan hambatan. Amati bagaimana kuat arus listrik berubah sesuai Hukum Ohm.</p><div className="lab-formula">I = <span>V</span> / <span>R</span></div><small>HUKUM OHM · V = I × R</small></div>
          <div className="sim-card">
            <div className="sim-header"><div><span className="live-dot"></span> SIMULATOR / 001</div><span>DC CIRCUIT</span></div>
            <div className="circuit">
              <div className="circuit-wire top-wire"></div><div className="battery"><span>+</span><i></i><span>−</span></div>
              <div className="resistor"><span>R</span><b>▱</b></div><div className="circuit-wire bottom-wire"></div>
              <div className="current-arrow">→ <small>ARUS (I)</small></div>
            </div>
            <div className="control-row"><div><label>TEGANGAN <b>{voltage} V</b></label><input type="range" min="1" max="24" value={voltage} onChange={e => setVoltage(Number(e.target.value))} /></div><div><label>HAMBATAN <b>{resistance} Ω</b></label><input type="range" min="1" max="12" value={resistance} onChange={e => setResistance(Number(e.target.value))} /></div></div>
            <div className="result"><div><small>KUAT ARUS TERHITUNG</small><strong>{current.toFixed(2)} <i>A</i></strong></div><div className="result-equation">{voltage} ÷ {resistance} = <b>{current.toFixed(2)} A</b></div></div>
            <p className="sim-hint">Geser pengatur untuk mengubah parameter rangkaian.</p>
          </div>
        </div>
      </section>

      <section className="section video-section" id="video">
        <div className="section-heading"><div><div className="eyebrow dark">WATCH & UNDERSTAND</div><h2>Visualisasikan<br /><em>konsep fisika.</em></h2></div><p>Gunakan video sebagai teman belajar untuk melihat konsep yang sulit dibayangkan secara langsung.</p></div>
        <div className="video-grid">
          <div className="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/VIDEO_ID" title="Video pembelajaran fisika" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe><div className="video-caption"><span>VIDEO PEMBELAJARAN</span><b>Kenali konsep listrik dinamis</b></div></div>
          <div className="video-aside"><div className="video-symbol">▶</div><div className="eyebrow dark">LEARNING TIP</div><h3>Jangan hanya menonton. Coba, amati, lalu simpulkan.</h3><p>Setelah menyimak video, buka Virtual Lab dan ubah parameter untuk menguji pemahamanmu.</p><button className="text-link" onClick={() => go("lab")}>Ke Virtual Lab <span>↗</span></button></div>
        </div>
        <p className="video-disclaimer">Catatan: video dapat diganti dengan tautan YouTube pembelajaran yang kamu pilih.</p>
      </section>

      <section className="quiz-section" id="kuis">
        <div className="quiz-wrap">
          <div><div className="eyebrow"><span className="pulse" /> TEST YOUR UNDERSTANDING</div><h2>Seberapa jauh<br />kamu <em>memahami?</em></h2><p>Uji pemahamanmu tentang Hukum Ohm melalui tiga pertanyaan singkat.</p><div className="quiz-count">{questions.length} PERTANYAAN <span>·</span> PILIH SATU JAWABAN</div></div>
          <div className="quiz-card">
            {questions.map((q, i) => <div className="question" key={i}><div className="question-title"><span>0{i+1}</span>{q.q}</div><div className="options">{q.a.map((a, j) => <button key={j} disabled={submitted} className={`option ${answers[i] === j ? "selected" : ""} ${submitted && j === q.correct ? "correct" : ""} ${submitted && answers[i] === j && j !== q.correct ? "wrong" : ""}`} onClick={() => setAnswers(old => { const next = [...old]; next[i] = j; return next; })}><span>{String.fromCharCode(65+j)}</span>{a}</button>)}</div>{submitted && <p className="explain">{q.explain}</p>}</div>)}
            {!submitted ? <button className="button-primary submit-quiz" disabled={answers.length !== questions.length || answers.some(a => a === undefined)} onClick={() => setSubmitted(true)}>Periksa jawaban <span>↗</span></button> : <div className="score-box"><strong>Skor kamu: {score}/{questions.length}</strong><button onClick={() => {setAnswers([]);setSubmitted(false);}}>Ulangi kuis ↻</button></div>}
          </div>
        </div>
      </section>

      <section className="closing"><div className="eyebrow dark">KEEP EXPLORING</div><h2>Semesta punya banyak<br />hal untuk <em>dipelajari.</em></h2><button className="button-primary" onClick={() => go("materi")}>Mulai petualanganmu <span>↗</span></button><div className="closing-orb">Φ</div></section>
      <footer><a className="brand" href="#"><span className="brand-mark">✳</span> physics<span>verse</span></a><span>© 2026 PHYSICSVERSE · LEARN BEYOND LIMITS</span><button onClick={() => window.scrollTo({top:0,behavior:"smooth"})}>KEMBALI KE ATAS ↑</button></footer>
    </main>
  );
}
