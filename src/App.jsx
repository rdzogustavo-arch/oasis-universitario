import { useState, useEffect, useRef } from "react";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&display=swap');`;

const FRASES = [
  // Autocuidado y descanso
  "El descanso no es rendirse, es recargar energía para seguir.",
  "Descansar también es productivo. Tu cerebro necesita silencio para aprender.",
  "No tienes que ganarte el derecho a descansar. Ya lo mereces.",
  "Dormir bien no es perder el tiempo; es la base de todo lo demás.",
  "El agotamiento no es una medalla de honor. Cuidarte es el verdadero logro.",
  // Presión y perfeccionismo
  "Un paso a la vez. No tienes que tenerlo todo resuelto hoy.",
  "Eres más que tus calificaciones. Tu valor no depende de un número.",
  "La perfección no existe; el progreso sí. Y tú lo estás haciendo.",
  "No te compares. Tu camino es único, tu ritmo también es válido.",
  "Cometer errores forma parte del aprendizaje, no del fracaso.",
  // Emociones difíciles
  "Está bien sentirse abrumado. Reconocerlo es el primer paso.",
  "Sentir que ya no puedes más es la señal de que necesitas apoyo, no de que fallaste.",
  "Tus emociones son válidas aunque nadie más las entienda hoy.",
  "Llorar no es debilidad. Es una forma honesta de procesar lo que duele.",
  "El caos que sientes por dentro no define lo que eres capaz de lograr.",
  // Avances pequeños
  "Cada pequeño avance cuenta. Celebra lo que lograste hoy, aunque parezca poco.",
  "Terminaste otro día. Eso ya es más de lo que crees.",
  "No midas tu día solo por lo que estudiaste. Mídelo también por cómo te cuidaste.",
  "Entregar algo imperfecto a tiempo es a veces mejor que la obra maestra que nunca llega.",
  "Hoy hiciste lo que pudiste con lo que tenías. Eso es suficiente.",
  // Perspectiva y sentido
  "Tu bienestar es tu mayor activo académico. Sin él, nada más funciona.",
  "Pedir ayuda es un acto de valentía, no de debilidad.",
  "Esta carrera no define toda tu vida. Es solo un capítulo, no el libro completo.",
  "El estrés de hoy no predice el éxito de mañana.",
  "Hay vida más allá de los plazos de entrega. Y es hermosa.",
  // Reconexión y propósito
  "Respira. Este momento difícil también pasará, como los anteriores.",
  "Recuerda por qué empezaste, pero también recuerda que puedes cambiar de rumbo.",
  "Tu curiosidad y tus ganas de aprender siguen ahí, solo necesitan espacio para respirar.",
  "No estás solo en esto. Millones de estudiantes sienten exactamente lo mismo hoy.",
  "El burnout es una señal, no un destino. Escucha lo que tu cuerpo te está diciendo.",
  // Cierre poderoso
  "Mereces una vida universitaria que no te cueste la salud. Exígela, construyela.",
];

const PERSONALIDAD_PREGUNTAS = [
  {
    pregunta: "¿Cómo sueles recargar energía cuando estás agotado?",
    opciones: [
      { texto: "Estando solo en silencio 🌿", tipo: "introvertido" },
      { texto: "Hablando con amigos o familia 🤝", tipo: "social" },
      { texto: "Moviéndome, caminando o haciendo ejercicio 🏃", tipo: "activo" },
      { texto: "Escuchando música o viendo algo 🎵", tipo: "sensorial" },
    ],
  },
  {
    pregunta: "¿Qué describe mejor tu burnout actual?",
    opciones: [
      { texto: "No puedo concentrarme en nada 🌀", tipo: "mental" },
      { texto: "Me siento emocionalmente vacío 💧", tipo: "emocional" },
      { texto: "Mi cuerpo está físicamente agotado 😴", tipo: "fisico" },
      { texto: "Todo me parece sin sentido o motivación 🌑", tipo: "existencial" },
    ],
  },
  {
    pregunta: "¿Cuánto tiempo libre realista tienes ahora mismo?",
    opciones: [
      { texto: "Solo 5 minutos ⚡", tipo: "micro" },
      { texto: "Unos 20-30 minutos 🌙", tipo: "corto" },
      { texto: "Más de una hora 🌅", tipo: "largo" },
    ],
  },
];

const RECOMENDACIONES = {
  introvertido: {
    mental: ["Journaling silencioso: escribe 3 cosas que lograste hoy", "Meditación guiada con audífonos en un cuarto oscuro", "Lee un capítulo de un libro que no sea académico"],
    emocional: ["Practica el llanto consciente: ponle nombre a lo que sientes", "Escríbete una carta compasiva como si le hablaras a un amigo", "Crea un ritual de 'cierre del día' con una vela y silencio"],
    fisico: ["Yoga suave de 10 minutos en YouTube", "Duerme una siesta de 20 minutos con música binaural", "Baño caliente con los ojos cerrados sin teléfono"],
    existencial: ["Lista de '3 cosas que me dan sentido esta semana'", "Reconecta con un hobby que abandonaste por estudios", "Escucha un podcast inspirador de alguien que admiras"],
  },
  social: {
    mental: ["Organiza un estudio grupal pero con regla de no hablar de estrés", "Cuéntale tu situación a alguien de confianza hoy", "Pide retroalimentación de un compañero sobre algo que hiciste bien"],
    emocional: ["Llama a alguien que te hace sentir bien, aunque sea 10 minutos", "Únete a un grupo de bienestar universitario o estudio", "Comparte una comida real con alguien (sin pantallas)"],
    fisico: ["Sal a caminar con un amigo o mascota", "Haz una clase de baile o ejercicio grupal online", "Cocina algo rico con alguien"],
    existencial: ["Conversa con un mentor o profesor que admires", "Únete a un proyecto o club que te apasione", "Organiza un 'día de gratitud' con tu grupo cercano"],
  },
  activo: {
    mental: ["Sal 15 minutos a caminar sin teléfono y observa el entorno", "Haz ejercicio cardiovascular de 20 min para liberar cortisol", "Baila solo en tu cuarto con tu playlist favorita"],
    emocional: ["Corre o camina y libera lo que sientes (la respiración agitada ayuda)", "Practica boxeo de sombra o golpea una almohada para soltar tensión", "Yoga dinámico de flujo para reconectar cuerpo y mente"],
    fisico: ["Estiramiento profundo de 15 minutos (pon un video guiado)", "Practica respiración 4-7-8 después de un ejercicio suave", "Baño de contraste: agua tibia luego fría (30 seg cada una)"],
    existencial: ["Sal a la naturaleza: un parque, jardín o simplemente el cielo", "Establece un ritual matutino activo de 10 min como ancla del día", "Practica algo físico retador que te dé logro inmediato"],
  },
  sensorial: {
    mental: ["Crea una playlist 'modo estudio profundo' con binaural beats", "Aromaterapia con lavanda mientras haces respiración profunda", "Diseña tu espacio de estudio para que sea visualmente inspirador"],
    emocional: ["Escucha música que exprese exactamente lo que sientes ahora", "Mira una película o serie que te permita procesar emociones", "Crea un mood board o collage digital de cómo quieres sentirte"],
    fisico: ["Masaje propio en manos, cuello y hombros por 10 min", "Envuélvete en una cobija suave y haz respiración consciente", "Prepara una bebida caliente reconfortante y bébela sin pantallas"],
    existencial: ["Arma una playlist de canciones que te recuerdan quién eres", "Revisita fotos de momentos felices o logros pasados", "Crea algo con tus manos: dibuja, cocina o planta algo"],
  },
};

const BREATH_EXERCISES = [
  { nombre: "Respiración 4-7-8", inhala: 4, sostiene: 7, exhala: 8, descripcion: "Reduce ansiedad rápidamente" },
  { nombre: "Respiración en caja", inhala: 4, sostiene: 4, exhala: 4, descripcion: "Equilibra el sistema nervioso" },
  { nombre: "Respiración relajante", inhala: 5, sostiene: 2, exhala: 7, descripcion: "Activa el nervio vago" },
];

// ─── Styles ──────────────────────────────────────────────────────────────────
const styles = `
  ${FONTS}
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Montserrat', sans-serif; }

  .oasis-root {
    min-height: 100vh;
    background: linear-gradient(135deg, #a8c8f0 0%, #c4b5e8 35%, #d4a8e8 60%, #b8d4f8 100%);
    display: flex; align-items: center; justify-content: center;
    position: relative; overflow: hidden; padding: 20px;
  }

  .blob { position: fixed; border-radius: 50%; filter: blur(60px); opacity: 0.4;
    animation: float 8s ease-in-out infinite; pointer-events: none; }
  .blob1 { width:350px;height:350px;background:#7eb8f7;top:-80px;left:-80px;animation-delay:0s; }
  .blob2 { width:280px;height:280px;background:#b89fdc;bottom:-60px;right:-60px;animation-delay:3s; }
  .blob3 { width:200px;height:200px;background:#f0c4e8;top:50%;left:60%;animation-delay:5s; }
  @keyframes float {
    0%,100%{transform:translate(0,0) scale(1);}
    33%{transform:translate(20px,-20px) scale(1.05);}
    66%{transform:translate(-15px,15px) scale(0.95);}
  }

  .glass {
    background: rgba(255,255,255,0.22); backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px); border: 1px solid rgba(255,255,255,0.45);
    border-radius: 24px; box-shadow: 0 8px 40px rgba(120,100,180,0.15);
  }

  .card { width:100%;max-width:480px;padding:40px 36px;
    animation:fadeSlideUp 0.6s cubic-bezier(0.16,1,0.3,1) both; position:relative; z-index:10; }
  @keyframes fadeSlideUp {
    from{opacity:0;transform:translateY(24px);}
    to{opacity:1;transform:translateY(0);}
  }

  .logo-tag { font-size:11px;font-weight:600;letter-spacing:3px;text-transform:uppercase;
    color:rgba(90,60,140,0.7);margin-bottom:8px; }
  h1 { font-size:2.2rem;font-weight:700;
    background:linear-gradient(135deg,#5a3c9e,#8b6dc8,#6aace8);
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
    line-height:1.2;margin-bottom:12px; }
  .subtitle { font-size:14px;color:rgba(60,40,100,0.65);font-weight:400;
    margin-bottom:24px;line-height:1.6; }

  .nav-grid { display:grid;grid-template-columns:1fr 1fr;gap:14px; }
  .nav-btn { display:flex;flex-direction:column;align-items:flex-start;padding:20px 18px;
    border-radius:18px;border:1px solid rgba(255,255,255,0.5);
    background:rgba(255,255,255,0.3);backdrop-filter:blur(10px);cursor:pointer;
    transition:all 0.25s ease;text-align:left;font-family:'Montserrat',sans-serif; }
  .nav-btn:hover { background:rgba(255,255,255,0.5);transform:translateY(-2px);
    box-shadow:0 8px 24px rgba(120,100,180,0.2); }
  .nav-btn .icon { font-size:26px;margin-bottom:10px; }
  .nav-btn .btn-title { font-size:13px;font-weight:700;color:#4a2d8e;margin-bottom:4px; }
  .nav-btn .btn-desc { font-size:11px;color:rgba(80,60,120,0.7);font-weight:400;line-height:1.4; }

  .back-btn { display:flex;align-items:center;gap:6px;background:none;border:none;
    font-family:'Montserrat',sans-serif;font-size:12px;font-weight:600;
    color:rgba(80,60,140,0.7);cursor:pointer;margin-bottom:28px;letter-spacing:0.5px;transition:color 0.2s; }
  .back-btn:hover { color:#5a3c9e; }

  h2 { font-size:1.5rem;font-weight:700;color:#3a1e7e;margin-bottom:8px; }
  .section-desc { font-size:13px;color:rgba(60,40,100,0.6);margin-bottom:28px;line-height:1.6;font-weight:400; }

  /* Breathing */
  .breath-tabs { display:flex;gap:8px;margin-bottom:28px;flex-wrap:wrap; }
  .breath-tab { padding:8px 14px;border-radius:20px;border:1.5px solid rgba(160,130,220,0.4);
    background:transparent;font-family:'Montserrat',sans-serif;font-size:11px;font-weight:600;
    color:rgba(80,50,140,0.7);cursor:pointer;transition:all 0.2s; }
  .breath-tab.active { background:rgba(130,100,200,0.2);border-color:rgba(130,100,200,0.6);color:#5a3c9e; }
  .breath-circle-wrap { display:flex;flex-direction:column;align-items:center;gap:24px;margin:16px 0 32px; }
  .breath-outer { width:160px;height:160px;border-radius:50%;background:rgba(255,255,255,0.15);
    border:1.5px solid rgba(255,255,255,0.4);display:flex;align-items:center;justify-content:center; }
  .breath-circle { width:110px;height:110px;border-radius:50%;
    background:radial-gradient(circle,rgba(140,110,220,0.6),rgba(100,160,230,0.5));
    display:flex;flex-direction:column;align-items:center;justify-content:center;
    box-shadow:0 0 30px rgba(130,100,200,0.4); }
  .breath-phase-text { font-size:12px;font-weight:700;color:white;text-transform:uppercase;letter-spacing:1px; }
  .breath-num { font-size:28px;font-weight:700;color:white; }
  .breath-info { text-align:center; }
  .breath-info .b-name { font-size:15px;font-weight:700;color:#3a1e7e; }
  .breath-info .b-desc { font-size:12px;color:rgba(60,40,100,0.6);margin-top:3px; }
  .breath-count { font-size:12px;color:rgba(80,50,140,0.6);font-weight:600; }

  .primary-btn { width:100%;padding:15px;border-radius:14px;border:none;
    background:linear-gradient(135deg,#7a50c8,#5b8de8);color:white;
    font-family:'Montserrat',sans-serif;font-size:14px;font-weight:700;cursor:pointer;
    transition:all 0.25s ease;letter-spacing:0.3px; }
  .primary-btn:hover { transform:translateY(-2px);box-shadow:0 8px 24px rgba(100,80,180,0.4); }
  .primary-btn:disabled { opacity:0.5;cursor:not-allowed;transform:none; }

  .kit-modes { display:grid;gap:12px;margin-bottom:4px; }
  .kit-mode-btn { padding:20px;border-radius:18px;border:1.5px solid rgba(180,150,230,0.4);
    background:rgba(255,255,255,0.25);text-align:left;cursor:pointer;transition:all 0.25s;
    font-family:'Montserrat',sans-serif; }
  .kit-mode-btn:hover { background:rgba(255,255,255,0.45);border-color:rgba(130,100,200,0.5);transform:translateY(-2px); }
  .kit-mode-btn .km-icon { font-size:24px;margin-bottom:8px;display:block; }
  .kit-mode-btn .km-title { font-size:14px;font-weight:700;color:#3a1e7e;margin-bottom:4px; }
  .kit-mode-btn .km-desc { font-size:12px;color:rgba(60,40,100,0.6);line-height:1.5; }

  /* Frases */
  .frase-box { padding:28px;border-radius:20px;background:rgba(255,255,255,0.25);
    border:1px solid rgba(255,255,255,0.5);margin-bottom:14px;min-height:120px;
    display:flex;align-items:center;justify-content:center;text-align:center; }
  .frase-text { font-size:15px;font-weight:500;color:#2d1a6e;line-height:1.75;transition:opacity 0.4s ease; }
  .frase-meta { display:flex;justify-content:space-between;align-items:center;margin-bottom:20px; }
  .frase-counter { font-size:11px;color:rgba(80,50,140,0.5);font-weight:600;letter-spacing:1px; }
  .frase-dots { display:flex;gap:5px;align-items:center; }
  .frase-dot { width:5px;height:5px;border-radius:50%;background:rgba(130,100,200,0.2);transition:all 0.3s; }
  .frase-dot.active { background:rgba(100,70,180,0.7);transform:scale(1.3); }

  /* Quiz */
  .progress-bar { height:4px;background:rgba(200,180,240,0.3);border-radius:4px;margin-bottom:28px;overflow:hidden; }
  .progress-fill { height:100%;background:linear-gradient(90deg,#7a50c8,#5b8de8);border-radius:4px;transition:width 0.4s ease; }
  .quiz-q { font-size:15px;font-weight:600;color:#2d1a6e;margin-bottom:20px;line-height:1.5; }
  .quiz-options { display:grid;gap:10px; }
  .quiz-opt { padding:14px 18px;border-radius:14px;border:1.5px solid rgba(180,150,230,0.35);
    background:rgba(255,255,255,0.22);cursor:pointer;font-family:'Montserrat',sans-serif;
    font-size:13px;font-weight:500;color:#3a1e7e;text-align:left;transition:all 0.2s; }
  .quiz-opt:hover { background:rgba(255,255,255,0.45);border-color:rgba(130,100,200,0.5);transform:translateX(4px); }

  .recs-list { display:grid;gap:12px;margin:20px 0 28px; }
  .rec-item { display:flex;gap:12px;align-items:flex-start;padding:16px;border-radius:14px;
    background:rgba(255,255,255,0.25);border:1px solid rgba(255,255,255,0.4);
    animation:fadeSlideUp 0.5s ease both; }
  .rec-item:nth-child(2){animation-delay:0.1s;} .rec-item:nth-child(3){animation-delay:0.2s;}
  .rec-dot { width:8px;height:8px;border-radius:50%;background:linear-gradient(135deg,#7a50c8,#5b8de8);
    flex-shrink:0;margin-top:5px; }
  .rec-text { font-size:13px;color:#2d1a6e;line-height:1.6;font-weight:400; }
  .completo-tag { display:inline-flex;align-items:center;gap:6px;padding:8px 16px;border-radius:20px;
    background:rgba(130,200,150,0.25);border:1px solid rgba(100,180,120,0.4);
    font-size:12px;font-weight:700;color:#2d7a4a;margin-bottom:20px; }
  .secondary-btn { width:100%;padding:13px;border-radius:14px;border:1.5px solid rgba(130,100,200,0.4);
    background:transparent;font-family:'Montserrat',sans-serif;font-size:13px;font-weight:600;
    color:#5a3c9e;cursor:pointer;transition:all 0.2s;margin-top:10px; }
  .secondary-btn:hover { background:rgba(130,100,200,0.1); }
`;

// ─── Main Component ───────────────────────────────────────────────────────────
export default function App() {
  const [pantalla, setPantalla] = useState("home");
  const [fraseActual, setFraseActual] = useState(0);
  const [fraseVisible, setFraseVisible] = useState(true);
  const [kitModo, setKitModo] = useState(null);
  const [preguntaIdx, setPreguntaIdx] = useState(0);
  const [respuestas, setRespuestas] = useState([]);
  const [recomendaciones, setRecomendaciones] = useState(null);
  const [breathIdx, setBreathIdx] = useState(0);
  const [breathPhase, setBreathPhase] = useState(null);
  const [breathTimer, setBreathTimer] = useState(0);
  const [breathActive, setBreathActive] = useState(false);
  const [breathCount, setBreathCount] = useState(0);
  const intervalRef = useRef(null);
  const breathIdxRef = useRef(breathIdx);
  breathIdxRef.current = breathIdx;

  const mostrarNuevaFrase = () => {
    setFraseVisible(false);
    setTimeout(() => {
      setFraseActual((prev) => (prev + 1) % FRASES.length);
      setFraseVisible(true);
    }, 400);
  };

  const responder = (tipo) => {
    const nuevas = [...respuestas, tipo];
    setRespuestas(nuevas);
    if (preguntaIdx + 1 < PERSONALIDAD_PREGUNTAS.length) {
      setPreguntaIdx((p) => p + 1);
    } else {
      const tipoPersonalidad = nuevas[0];
      const tipoBurnout = nuevas[1];
      const recs = RECOMENDACIONES[tipoPersonalidad]?.[tipoBurnout] || [
        "Toma un descanso consciente ahora mismo",
        "Realiza 5 respiraciones profundas",
        "Escríbete un mensaje de amor propio",
      ];
      setRecomendaciones(recs);
    }
  };

  const reiniciarKit = () => {
    setPreguntaIdx(0); setRespuestas([]); setRecomendaciones(null); setKitModo(null);
  };

  const stopBreath = () => {
    clearInterval(intervalRef.current);
    setBreathActive(false);
    setBreathPhase(null);
  };

  const runPhase = (fase, duracion, idxSnapshot) => {
    setBreathPhase(fase);
    setBreathTimer(duracion);
    let t = duracion;
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      t--;
      setBreathTimer(t);
      if (t <= 0) {
        clearInterval(intervalRef.current);
        const ej = BREATH_EXERCISES[idxSnapshot];
        if (fase === "inhala") {
          if (ej.sostiene > 0) runPhase("sostén", ej.sostiene, idxSnapshot);
          else runPhase("exhala", ej.exhala, idxSnapshot);
        } else if (fase === "sostén") {
          runPhase("exhala", ej.exhala, idxSnapshot);
        } else {
          setBreathCount((c) => {
            const nc = c + 1;
            if (nc < 4) runPhase("inhala", ej.inhala, idxSnapshot);
            else { setBreathActive(false); setBreathPhase("completo"); }
            return nc;
          });
        }
      }
    }, 1000);
  };

  const startBreath = () => {
    const idx = breathIdxRef.current;
    setBreathActive(true);
    setBreathCount(0);
    runPhase("inhala", BREATH_EXERCISES[idx].inhala, idx);
  };

  useEffect(() => () => clearInterval(intervalRef.current), []);

  const circleScale = breathPhase === "inhala" ? 1.4 : breathPhase === "sostén" ? 1.4 : breathPhase === "exhala" ? 0.8 : 1;
  const ej = BREATH_EXERCISES[breathIdx];
  const circleTransition = breathPhase === "inhala"
    ? `transform ${ej.inhala}s ease-in`
    : breathPhase === "sostén" ? "transform 0.3s"
    : `transform ${ej.exhala}s ease-out`;

  // dots for frases
  const DOTS = 9;
  const dotStart = Math.max(0, Math.min(fraseActual - Math.floor(DOTS / 2), FRASES.length - DOTS));

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: styles }} />
      <div className="oasis-root">
        <div className="blob blob1" />
        <div className="blob blob2" />
        <div className="blob blob3" />

        {/* ── HOME ── */}
        {pantalla === "home" && (
          <div className="card glass" key="home">
            <p className="logo-tag">🌿 Bienestar Universitario</p>
            <h1>Oasis<br />Universitario</h1>
            <p className="subtitle">Tu espacio de calma en medio del caos académico. Respira, reconéctate y cuídate.</p>
            <div className="nav-grid">
              <button className="nav-btn" onClick={() => setPantalla("respiracion")}>
                <span className="icon">🫁</span>
                <span className="btn-title">Respiración</span>
                <span className="btn-desc">Técnicas para reducir el estrés al instante</span>
              </button>
              <button className="nav-btn" onClick={() => setPantalla("kit")}>
                <span className="icon">💜</span>
                <span className="btn-title">Kit Emocional</span>
                <span className="btn-desc">Frases y guía personalizada anti-burnout</span>
              </button>
            </div>
          </div>
        )}

        {/* ── RESPIRACIÓN ── */}
        {pantalla === "respiracion" && (
          <div className="card glass" key="respiracion">
            <button className="back-btn" onClick={() => { stopBreath(); setPantalla("home"); }}>← Volver</button>
            <h2>Ejercicios de<br />Respiración</h2>
            <p className="section-desc">Elige una técnica y sigue el ritmo visual. 4 ciclos completos.</p>
            <div className="breath-tabs">
              {BREATH_EXERCISES.map((e, i) => (
                <button key={i}
                  className={`breath-tab ${breathIdx === i ? "active" : ""}`}
                  onClick={() => { setBreathIdx(i); stopBreath(); }}
                  disabled={breathActive}
                >{e.nombre}</button>
              ))}
            </div>
            <div className="breath-circle-wrap">
              <div className="breath-outer">
                <div className="breath-circle" style={{
                  transform: `scale(${breathActive ? circleScale : 1})`,
                  transition: breathActive ? circleTransition : "transform 0.5s ease",
                }}>
                  {breathActive && breathPhase !== "completo" && (
                    <><span className="breath-phase-text">{breathPhase}</span><span className="breath-num">{breathTimer}</span></>
                  )}
                  {!breathActive && breathPhase !== "completo" && (
                    <span style={{ fontSize: 28, color: "rgba(255,255,255,0.85)" }}>🫁</span>
                  )}
                  {breathPhase === "completo" && <span style={{ fontSize: 32 }}>✨</span>}
                </div>
              </div>
              <div className="breath-info">
                <p className="b-name">{ej.nombre}</p>
                <p className="b-desc">{ej.descripcion}</p>
                {breathActive && <p className="breath-count" style={{ marginTop: 6 }}>Ciclo {breathCount + 1} de 4</p>}
                {breathPhase === "completo" && <p className="breath-count" style={{ color: "#2d7a4a", marginTop: 6 }}>¡4 ciclos completados! 🌿</p>}
              </div>
            </div>
            <button className="primary-btn" onClick={breathActive ? stopBreath : startBreath}>
              {breathActive ? "⏸ Pausar" : breathPhase === "completo" ? "🔄 Repetir ejercicio" : "▶ Comenzar ejercicio"}
            </button>
          </div>
        )}

        {/* ── KIT — selector ── */}
        {pantalla === "kit" && kitModo === null && (
          <div className="card glass" key="kit-menu">
            <button className="back-btn" onClick={() => setPantalla("home")}>← Volver</button>
            <h2>Kit Emocional</h2>
            <p className="section-desc">¿Cómo quieres explorar tu bienestar hoy?</p>
            <div className="kit-modes">
              <button className="kit-mode-btn" onClick={() => setKitModo("frases")}>
                <span className="km-icon">💬</span>
                <p className="km-title">Frases de apoyo</p>
                <p className="km-desc">31 mensajes reconfortantes. Descubre uno nuevo con cada clic.</p>
              </button>
              <button className="kit-mode-btn" onClick={() => setKitModo("quiz")}>
                <span className="km-icon">🧭</span>
                <p className="km-title">Guía personalizada</p>
                <p className="km-desc">3 preguntas sobre ti → recomendaciones únicas para tu tipo de burnout.</p>
              </button>
            </div>
          </div>
        )}

        {/* ── FRASES ── */}
        {pantalla === "kit" && kitModo === "frases" && (
          <div className="card glass" key="frases">
            <button className="back-btn" onClick={reiniciarKit}>← Kit Emocional</button>
            <h2>Frases de Apoyo 💬</h2>
            <p className="section-desc">Cada frase es un recordatorio de que no estás solo en esto.</p>
            <div className="frase-box">
              <p className="frase-text" style={{ opacity: fraseVisible ? 1 : 0 }}>
                "{FRASES[fraseActual]}"
              </p>
            </div>
            <div className="frase-meta">
              <span className="frase-counter">{fraseActual + 1} / {FRASES.length}</span>
              <div className="frase-dots">
                {Array.from({ length: DOTS }, (_, i) => {
                  const idx = dotStart + i;
                  return idx < FRASES.length
                    ? <div key={idx} className={`frase-dot ${idx === fraseActual ? "active" : ""}`} />
                    : null;
                })}
              </div>
            </div>
            <button className="primary-btn" onClick={mostrarNuevaFrase}>
              ✨ Descubrir otra frase
            </button>
          </div>
        )}

        {/* ── QUIZ ── */}
        {pantalla === "kit" && kitModo === "quiz" && !recomendaciones && (
          <div className="card glass" key={`quiz-${preguntaIdx}`}>
            <button className="back-btn" onClick={reiniciarKit}>← Kit Emocional</button>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${(preguntaIdx / PERSONALIDAD_PREGUNTAS.length) * 100}%` }} />
            </div>
            <h2>Guía Personalizada</h2>
            <p className="section-desc">Pregunta {preguntaIdx + 1} de {PERSONALIDAD_PREGUNTAS.length}</p>
            <p className="quiz-q">{PERSONALIDAD_PREGUNTAS[preguntaIdx].pregunta}</p>
            <div className="quiz-options">
              {PERSONALIDAD_PREGUNTAS[preguntaIdx].opciones.map((op, i) => (
                <button key={i} className="quiz-opt" onClick={() => responder(op.tipo)}>{op.texto}</button>
              ))}
            </div>
          </div>
        )}

        {/* ── RECOMENDACIONES ── */}
        {pantalla === "kit" && kitModo === "quiz" && recomendaciones && (
          <div className="card glass" key="recs">
            <button className="back-btn" onClick={reiniciarKit}>← Kit Emocional</button>
            <div className="completo-tag">✅ Perfil analizado</div>
            <h2>Tus recomendaciones 🌿</h2>
            <p className="section-desc">Basado en tu perfil, estrategias diseñadas para ti:</p>
            <div className="recs-list">
              {recomendaciones.map((r, i) => (
                <div key={i} className="rec-item">
                  <div className="rec-dot" />
                  <p className="rec-text">{r}</p>
                </div>
              ))}
            </div>
            <button className="primary-btn" onClick={reiniciarKit}>🔄 Volver a intentar</button>
            <button className="secondary-btn" onClick={() => setPantalla("home")}>Ir al inicio</button>
          </div>
        )}
      </div>
    </>
  );
}
