import { useState, useEffect } from "react";

const SERVICES = [
  {
    icon: "⬡",
    title: "Diseño Web Personalizado",
    price: "Desde €1.200",
    desc: "Páginas web únicas diseñadas específicamente para tu marca que convierten visitantes en clientes.",
    features: ["Diseño responsive", "UI/UX optimizado", "Branding integrado"],
  },
  {
    icon: "◈",
    title: "Branding Digital",
    price: "Desde €800",
    desc: "Identidad visual completa para fortalecer tu presencia digital. Construimos marcas que se recuerdan.",
    features: ["Logo y marca", "Guía de estilo", "Assets digitales"],
  },
];

const STATS = [
  { value: "150+", label: "Proyectos" },
  { value: "98%", label: "Satisfacción" },
  { value: "5+", label: "Años" },
  { value: "24h", label: "Soporte" },
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActiveSection(id);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      style={{
        fontFamily: "'Inter', sans-serif",
        background: "#ffffff",
        color: "#0f172a",
        overflowX: "hidden",
        width: "100%",
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
        rel="stylesheet"
      />
      <style>{`
        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
        html, body { overflow-x: hidden; width: 100%; }
        ::selection { background: #2563eb22; color: #2563eb; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }

        .anim-1 { animation: fadeUp 0.6s 0.1s both; }
        .anim-2 { animation: fadeUp 0.6s 0.25s both; }
        .anim-3 { animation: fadeUp 0.6s 0.4s both; }
        .anim-4 { animation: fadeUp 0.6s 0.55s both; }
        .anim-5 { animation: fadeUp 0.6s 0.7s both; }

        .nav-item {
          font-size: 14px; font-weight: 500; color: #64748b;
          cursor: pointer; transition: color 0.2s; letter-spacing: -0.01em;
        }
        .nav-item:hover { color: #0f172a; }
        .nav-item.active { color: #2563eb; }

        .btn-blue {
          background: #2563eb; color: #fff; padding: 12px 28px; border: none;
          border-radius: 8px; font-size: 14px; font-weight: 600; cursor: pointer;
          transition: all 0.2s; letter-spacing: -0.01em; font-family: 'Inter', sans-serif;
        }
        .btn-blue:hover { background: #1d4ed8; transform: translateY(-1px); box-shadow: 0 8px 24px #2563eb33; }

        .btn-ghost {
          background: transparent; color: #0f172a; padding: 12px 28px;
          border: 1.5px solid #e2e8f0; border-radius: 8px; font-size: 14px;
          font-weight: 600; cursor: pointer; transition: all 0.2s;
          letter-spacing: -0.01em; font-family: 'Inter', sans-serif;
        }
        .btn-ghost:hover { border-color: #2563eb; color: #2563eb; background: #2563eb08; }

        .service-card {
          background: #fff; border: 1.5px solid #f1f5f9;
          border-radius: 16px; padding: 36px; position: relative; overflow: hidden;
          transition: all 0.3s cubic-bezier(0.23, 1, 0.32, 1);
        }
        .service-card:hover {
          border-color: #2563eb33;
          transform: translateY(-4px);
          box-shadow: 0 20px 60px #0f172a0d, 0 4px 16px #2563eb11;
        }
        .service-card::before {
          content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px;
          background: linear-gradient(90deg, #2563eb, #60a5fa);
          transform: scaleX(0); transform-origin: left;
          transition: transform 0.3s ease;
        }
        .service-card:hover::before { transform: scaleX(1); }

        .input-field {
          width: 100%; background: #f8fafc; border: 1.5px solid #e2e8f0;
          border-radius: 8px; color: #0f172a; padding: 13px 16px;
          font-family: 'Inter', sans-serif; font-size: 14px; transition: all 0.2s; outline: none;
        }
        .input-field:focus { border-color: #2563eb; background: #fff; box-shadow: 0 0 0 3px #2563eb15; }
        .input-field::placeholder { color: #94a3b8; }

        .label {
          font-size: 12px; font-weight: 600; color: #64748b;
          letter-spacing: 0.04em; text-transform: uppercase; margin-bottom: 6px; display: block;
        }

        .badge {
          display: inline-flex; align-items: center; gap: 6px;
          background: #eff6ff; color: #2563eb; border: 1px solid #bfdbfe;
          padding: 5px 12px; border-radius: 100px; font-size: 12px; font-weight: 600;
        }
        .badge-dot {
          width: 6px; height: 6px; background: #2563eb;
          border-radius: 50%; animation: pulse 2s infinite;
        }

        .stat-card {
          padding: 28px 24px; border-radius: 12px; background: #f8fafc;
          border: 1px solid #f1f5f9; text-align: center; transition: all 0.2s;
        }
        .stat-card:hover { background: #eff6ff; border-color: #bfdbfe; }

        .footer-link {
          font-size: 14px; color: #94a3b8; cursor: pointer;
          transition: color 0.2s; display: block; margin-bottom: 10px;
        }
        .footer-link:hover { color: #60a5fa; }

        .section-label {
          font-size: 12px; font-weight: 700; color: #2563eb;
          letter-spacing: 0.08em; text-transform: uppercase;
          display: flex; align-items: center; gap: 8px; margin-bottom: 16px;
        }
        .section-label::before {
          content: ''; width: 20px; height: 2px;
          background: #2563eb; border-radius: 1px;
        }

        .hero-preview-card {
          background: #fff; border-radius: 14px; padding: 24px 28px;
          border: 1.5px solid #f1f5f9; display: flex; align-items: center; gap: 20;
          box-shadow: 0 2px 16px #0f172a06; transition: all 0.25s; cursor: pointer;
        }
        .hero-preview-card:hover {
          border-color: #bfdbfe;
          box-shadow: 0 8px 32px #2563eb0e;
        }
      `}</style>

      {/* NAV */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: scrolled ? "14px 60px" : "22px 60px",
          background: scrolled ? "rgba(255,255,255,0.95)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid #f1f5f9" : "none",
          transition: "all 0.35s ease",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 32,
              height: 32,
              background: "linear-gradient(135deg, #2563eb, #60a5fa)",
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ color: "#fff", fontSize: 14, fontWeight: 800 }}>
              N
            </span>
          </div>
          <span
            style={{
              fontWeight: 800,
              fontSize: 16,
              letterSpacing: "-0.03em",
              color: "#0f172a",
            }}
          >
            nexus<span style={{ color: "#2563eb" }}>studio</span>
          </span>
        </div>

        <div style={{ display: "flex", gap: 36, alignItems: "center" }}>
          {[
            ["inicio", "Inicio"],
            ["servicios", "Servicios"],
            ["contacto", "Contacto"],
          ].map(([id, label]) => (
            <span
              key={id}
              className={"nav-item " + (activeSection === id ? "active" : "")}
              onClick={() => scrollTo(id)}
            >
              {label}
            </span>
          ))}
          <button className="btn-blue" onClick={() => scrollTo("contacto")}>
            Contactar
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section
        id="inicio"
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          padding: "140px 60px 100px",
          position: "relative",
          overflow: "hidden",
          background: "linear-gradient(160deg, #fff 55%, #eff6ff 100%)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "15%",
            right: "5%",
            width: 500,
            height: 500,
            background:
              "radial-gradient(circle, #2563eb0a 0%, transparent 70%)",
            borderRadius: "50%",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "10%",
            right: "15%",
            width: 320,
            height: 320,
            border: "1px solid #e2e8f0",
            borderRadius: "50%",
            opacity: 0.6,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "12%",
            right: "17%",
            width: 220,
            height: 220,
            border: "1px solid #bfdbfe",
            borderRadius: "50%",
            opacity: 0.4,
          }}
        />

        <div
          style={{
            maxWidth: 1200,
            width: "100%",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 80,
            alignItems: "center",
          }}
        >
          <div>
            <div className="badge anim-1" style={{ marginBottom: 28 }}>
              <span className="badge-dot" />
              Disponible para nuevos proyectos
            </div>

            <h1
              className="anim-2"
              style={{
                fontSize: "clamp(36px, 5vw, 64px)",
                fontWeight: 900,
                lineHeight: 1.05,
                letterSpacing: "-0.04em",
                color: "#0f172a",
                marginBottom: 24,
              }}
            >
              Creamos webs que
              <br />
              <span style={{ color: "#2563eb" }}>generan resultados</span>
              <br />
              para tu negocio
            </h1>

            <p
              className="anim-3"
              style={{
                fontSize: 17,
                lineHeight: 1.7,
                color: "#64748b",
                maxWidth: 440,
                marginBottom: 40,
              }}
            >
              Transformamos tus ideas en páginas web profesionales que impulsan
              tu negocio y conectan con tu audiencia de manera efectiva.
            </p>

            <div
              className="anim-4"
              style={{ display: "flex", gap: 12, flexWrap: "wrap" }}
            >
              <button
                className="btn-blue"
                onClick={() => scrollTo("servicios")}
                style={{ padding: "14px 32px", fontSize: 15 }}
              >
                Ver servicios →
              </button>
              <button
                className="btn-ghost"
                onClick={() => scrollTo("contacto")}
                style={{ padding: "14px 32px", fontSize: 15 }}
              >
                Hablemos
              </button>
            </div>

            <div
              className="anim-5"
              style={{ display: "flex", gap: 32, marginTop: 52 }}
            >
              {[
                ["150+", "Proyectos"],
                ["5+", "Años"],
                ["98%", "Satisfacción"],
              ].map(([v, l]) => (
                <div key={l}>
                  <div
                    style={{
                      fontSize: 24,
                      fontWeight: 800,
                      color: "#0f172a",
                      letterSpacing: "-0.03em",
                    }}
                  >
                    {v}
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      color: "#94a3b8",
                      fontWeight: 500,
                      marginTop: 2,
                    }}
                  >
                    {l}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className="anim-4"
            style={{ display: "flex", flexDirection: "column", gap: 16 }}
          >
            {SERVICES.map((s, i) => (
              <div
                key={i}
                className="hero-preview-card"
                onClick={() => scrollTo("servicios")}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: "linear-gradient(135deg, #eff6ff, #dbeafe)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 20,
                    color: "#2563eb",
                    flexShrink: 0,
                  }}
                >
                  {s.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: 15,
                      color: "#0f172a",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {s.title}
                  </div>
                  <div style={{ fontSize: 13, color: "#94a3b8", marginTop: 2 }}>
                    {s.price}
                  </div>
                </div>
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 8,
                    background: "#f8fafc",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#2563eb",
                  }}
                >
                  →
                </div>
              </div>
            ))}

            <div
              style={{
                background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
                borderRadius: 14,
                padding: "24px 28px",
                color: "#fff",
                boxShadow: "0 8px 32px #2563eb33",
              }}
            >
              <div
                style={{
                  fontSize: 13,
                  opacity: 0.8,
                  marginBottom: 8,
                  fontWeight: 500,
                }}
              >
                ¿Tienes un proyecto en mente?
              </div>
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 700,
                  marginBottom: 16,
                  letterSpacing: "-0.02em",
                }}
              >
                Hablemos hoy mismo
              </div>
              <button
                onClick={() => scrollTo("contacto")}
                style={{
                  background: "rgba(255,255,255,0.2)",
                  color: "#fff",
                  border: "1px solid rgba(255,255,255,0.3)",
                  borderRadius: 8,
                  padding: "8px 20px",
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "Inter, sans-serif",
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "rgba(255,255,255,0.3)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "rgba(255,255,255,0.2)")
                }
              >
                Empezar →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* STRIP */}
      <div
        style={{
          background: "#0f172a",
          padding: "18px 60px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 40,
          flexWrap: "wrap",
        }}
      >
        {[
          "Diseño Web",
          "UI/UX",
          "Branding",
          "E-commerce",
          "SEO",
          "Responsive",
        ].map((item, i, arr) => (
          <div
            key={item}
            style={{ display: "flex", alignItems: "center", gap: 40 }}
          >
            <span
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: "#475569",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              {item}
            </span>
            {i < arr.length - 1 && <span style={{ color: "#1e293b" }}>·</span>}
          </div>
        ))}
      </div>

      {/* SERVICES */}
      <section
        id="servicios"
        style={{ padding: "120px 60px", background: "#fff" }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 80,
              marginBottom: 72,
              alignItems: "end",
            }}
          >
            <div>
              <div className="section-label">Servicios</div>
              <h2
                style={{
                  fontSize: "clamp(32px, 4vw, 48px)",
                  fontWeight: 900,
                  letterSpacing: "-0.03em",
                  lineHeight: 1.1,
                  color: "#0f172a",
                }}
              >
                Nuestros
                <br />
                <span style={{ color: "#2563eb" }}>Servicios</span>
              </h2>
            </div>
            <p style={{ fontSize: 16, color: "#64748b", lineHeight: 1.7 }}>
              Ofrecemos soluciones completas de desarrollo web adaptadas a las
              necesidades específicas de cada cliente.
            </p>
          </div>

          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}
          >
            {SERVICES.map((svc, i) => (
              <div key={i} className="service-card">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: 24,
                  }}
                >
                  <div
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 14,
                      background: "linear-gradient(135deg, #eff6ff, #dbeafe)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 22,
                      color: "#2563eb",
                    }}
                  >
                    {svc.icon}
                  </div>
                  <span
                    style={{
                      background: "#eff6ff",
                      color: "#2563eb",
                      padding: "6px 14px",
                      borderRadius: 100,
                      fontSize: 13,
                      fontWeight: 700,
                      border: "1px solid #bfdbfe",
                    }}
                  >
                    {svc.price}
                  </span>
                </div>
                <h3
                  style={{
                    fontSize: 20,
                    fontWeight: 800,
                    letterSpacing: "-0.02em",
                    color: "#0f172a",
                    marginBottom: 12,
                  }}
                >
                  {svc.title}
                </h3>
                <p
                  style={{
                    fontSize: 14,
                    color: "#64748b",
                    lineHeight: 1.7,
                    marginBottom: 24,
                  }}
                >
                  {svc.desc}
                </p>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                    marginBottom: 28,
                  }}
                >
                  {svc.features.map((f, j) => (
                    <div
                      key={j}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        fontSize: 14,
                        color: "#374151",
                      }}
                    >
                      <div
                        style={{
                          width: 18,
                          height: 18,
                          borderRadius: 5,
                          background: "#eff6ff",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <span style={{ color: "#2563eb", fontSize: 11 }}>
                          ✓
                        </span>
                      </div>
                      {f}
                    </div>
                  ))}
                </div>
                <button
                  className="btn-blue"
                  onClick={() => scrollTo("contacto")}
                  style={{ width: "100%" }}
                >
                  Solicitar presupuesto →
                </button>
              </div>
            ))}
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 16,
              marginTop: 48,
            }}
          >
            {STATS.map((s, i) => (
              <div key={i} className="stat-card">
                <div
                  style={{
                    fontSize: 32,
                    fontWeight: 900,
                    color: "#2563eb",
                    letterSpacing: "-0.03em",
                  }}
                >
                  {s.value}
                </div>
                <div
                  style={{
                    fontSize: 13,
                    color: "#94a3b8",
                    fontWeight: 500,
                    marginTop: 4,
                  }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "0 60px 120px", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div
            style={{
              background: "linear-gradient(135deg, #0f172a, #1e3a5f)",
              borderRadius: 24,
              padding: "72px 80px",
              display: "grid",
              gridTemplateColumns: "1fr auto",
              gap: 48,
              alignItems: "center",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "-60px",
                right: "15%",
                width: 300,
                height: 300,
                background:
                  "radial-gradient(circle, #2563eb22, transparent 70%)",
                borderRadius: "50%",
              }}
            />
            <div>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#60a5fa",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  marginBottom: 16,
                }}
              >
                ¿Listo para empezar?
              </div>
              <h3
                style={{
                  fontSize: "clamp(24px, 3vw, 40px)",
                  fontWeight: 900,
                  color: "#fff",
                  letterSpacing: "-0.03em",
                  lineHeight: 1.2,
                }}
              >
                Transformamos ideas en
                <br />
                <span style={{ color: "#60a5fa" }}>experiencias digitales</span>
              </h3>
            </div>
            <button
              className="btn-blue"
              onClick={() => scrollTo("contacto")}
              style={{
                padding: "16px 40px",
                fontSize: 15,
                flexShrink: 0,
                boxShadow: "0 4px 20px #2563eb44",
              }}
            >
              Iniciar proyecto →
            </button>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contacto"
        style={{ padding: "80px 60px 120px", background: "#f8fafc" }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <div className="section-label" style={{ justifyContent: "center" }}>
              Contacto
            </div>
            <h2
              style={{
                fontSize: "clamp(32px, 4vw, 48px)",
                fontWeight: 900,
                letterSpacing: "-0.03em",
                color: "#0f172a",
                marginBottom: 16,
              }}
            >
              Hablemos de tu <span style={{ color: "#2563eb" }}>proyecto</span>
            </h2>
            <p
              style={{
                fontSize: 16,
                color: "#64748b",
                maxWidth: 440,
                margin: "0 auto",
              }}
            >
              Cuéntanos tu idea. Te responderemos en menos de 24 horas con una
              propuesta personalizada.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1.4fr",
              gap: 80,
              alignItems: "start",
            }}
          >
            <div>
              {[
                ["✉", "Email", "info@nexusstudio.com"],
                ["⚡", "Respuesta", "Menos de 24 horas"],
                ["📍", "Ubicación", "Madrid, España"],
              ].map(([icon, label, val]) => (
                <div
                  key={label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    marginBottom: 24,
                  }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      background: "#eff6ff",
                      borderRadius: 10,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 18,
                      flexShrink: 0,
                    }}
                  >
                    {icon}
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: 12,
                        color: "#94a3b8",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                        marginBottom: 2,
                      }}
                    >
                      {label}
                    </div>
                    <div
                      style={{
                        fontSize: 15,
                        fontWeight: 600,
                        color: "#0f172a",
                      }}
                    >
                      {val}
                    </div>
                  </div>
                </div>
              ))}

              <div
                style={{
                  marginTop: 32,
                  background: "#fff",
                  borderRadius: 16,
                  padding: "28px",
                  border: "1.5px solid #e2e8f0",
                  boxShadow: "0 2px 12px #0f172a06",
                }}
              >
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#0f172a",
                    marginBottom: 16,
                  }}
                >
                  ¿Por qué elegirnos?
                </div>
                {[
                  "Diseño 100% personalizado",
                  "Entrega en tiempo y forma",
                  "Soporte post-lanzamiento",
                  "Resultados medibles",
                ].map((item) => (
                  <div
                    key={item}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      marginBottom: 10,
                      fontSize: 14,
                      color: "#374151",
                    }}
                  >
                    <div
                      style={{
                        width: 18,
                        height: 18,
                        borderRadius: 5,
                        background: "#eff6ff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <span style={{ color: "#2563eb", fontSize: 11 }}>✓</span>
                    </div>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                background: "#fff",
                borderRadius: 20,
                padding: "44px",
                border: "1.5px solid #e2e8f0",
                boxShadow: "0 4px 40px #0f172a06",
              }}
            >
              {submitted ? (
                <div style={{ textAlign: "center", padding: "40px 0" }}>
                  <div
                    style={{
                      width: 64,
                      height: 64,
                      background: "linear-gradient(135deg, #eff6ff, #dbeafe)",
                      borderRadius: 16,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 28,
                      margin: "0 auto 20px",
                      color: "#2563eb",
                    }}
                  >
                    ✓
                  </div>
                  <h3
                    style={{
                      fontSize: 22,
                      fontWeight: 800,
                      color: "#0f172a",
                      marginBottom: 10,
                    }}
                  >
                    ¡Mensaje enviado!
                  </h3>
                  <p
                    style={{ fontSize: 15, color: "#64748b", lineHeight: 1.6 }}
                  >
                    Gracias por contactarnos. Te responderemos en menos de 24
                    horas.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  style={{ display: "flex", flexDirection: "column", gap: 20 }}
                >
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 16,
                    }}
                  >
                    <div>
                      <label className="label">Nombre</label>
                      <input
                        className="input-field"
                        placeholder="Tu nombre"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className="label">Email</label>
                      <input
                        className="input-field"
                        type="email"
                        placeholder="tu@email.com"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                      />
                    </div>
                  </div>
                  <div>
                    <label className="label">Servicio de interés</label>
                    <select
                      className="input-field"
                      value={formData.service}
                      onChange={(e) =>
                        setFormData({ ...formData, service: e.target.value })
                      }
                    >
                      <option value="">Selecciona un servicio</option>
                      <option>Diseño Web Personalizado</option>
                      <option>Branding Digital</option>
                      <option>Ambos servicios</option>
                      <option>Otro</option>
                    </select>
                  </div>
                  <div>
                    <label className="label">Tu proyecto</label>
                    <textarea
                      className="input-field"
                      rows={5}
                      placeholder="Describe tu idea, objetivos y cualquier detalle relevante..."
                      required
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      style={{ resize: "none" }}
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-blue"
                    style={{ width: "100%", padding: "15px", fontSize: 15 }}
                  >
                    Enviar mensaje →
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#0f172a", padding: "60px 60px 36px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.5fr 1fr 1fr 1fr",
              gap: 48,
              marginBottom: 56,
            }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 16,
                }}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    background: "linear-gradient(135deg, #2563eb, #60a5fa)",
                    borderRadius: 8,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span
                    style={{ color: "#fff", fontSize: 14, fontWeight: 800 }}
                  >
                    N
                  </span>
                </div>
                <span
                  style={{
                    fontWeight: 800,
                    fontSize: 16,
                    letterSpacing: "-0.03em",
                    color: "#fff",
                  }}
                >
                  nexus<span style={{ color: "#60a5fa" }}>studio</span>
                </span>
              </div>
              <p
                style={{
                  fontSize: 14,
                  color: "#475569",
                  lineHeight: 1.7,
                  maxWidth: 240,
                }}
              >
                Creamos experiencias digitales que transforman negocios. Diseño
                y desarrollo web de alto impacto.
              </p>
            </div>
            <div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: "#64748b",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginBottom: 20,
                }}
              >
                Servicios
              </div>
              {["Diseño Web", "Branding Digital", "Consultoría", "SEO"].map(
                (i) => (
                  <span key={i} className="footer-link">
                    {i}
                  </span>
                ),
              )}
            </div>
            <div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: "#64748b",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginBottom: 20,
                }}
              >
                Empresa
              </div>
              {["Sobre nosotros", "Portfolio", "Blog", "Carreras"].map((i) => (
                <span key={i} className="footer-link">
                  {i}
                </span>
              ))}
            </div>
            <div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: "#64748b",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginBottom: 20,
                }}
              >
                Contacto
              </div>
              {[
                "info@nexusstudio.com",
                "+34 900 000 000",
                "Madrid, España",
              ].map((i) => (
                <span key={i} className="footer-link">
                  {i}
                </span>
              ))}
            </div>
          </div>
          <div
            style={{
              borderTop: "1px solid #1e293b",
              paddingTop: 28,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span style={{ fontSize: 13, color: "#475569" }}>
              © 2025 Nexus Studio. Todos los derechos reservados.
            </span>
            <span style={{ fontSize: 13, color: "#475569" }}>
              Creando web desde 2020
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
