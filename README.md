# Site 02 Mkt Digital Empresa Local

<!DOCTYPE html>

<html lang="pt-BR">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>Mkt Digital Para Empresa Local | Domine o Google em Sumaré e Campinas</title>
<meta name="description" content="Diagnóstico profissional do seu Google Meu Negócio. Descubra por que seus clientes não estão te encontrando em Sumaré e Campinas. Análise gratuita agora."/>
<meta property="og:title" content="Mkt Digital Para Empresa Local"/>
<meta property="og:description" content="Domine o Google na sua região. Google Meu Negócio + Google Ads para médicos, dentistas, advogados e mais."/>
<link rel="preconnect" href="https://fonts.googleapis.com"/>
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap" rel="stylesheet"/>

<style>
:root {
  --gold: #C8A84B;
  --gold-l: #E8C96A;
  --gold-d: #9A7A2A;
  --dark: #04080F;
  --dark2: #080E1A;
  --dark3: #0D1526;
  --dark4: #121E34;
  --white: #FFFFFF;
  --light: #E8E0D0;
  --muted: #6A7A8A;
  --green: #25D366;
  --green-d: #1DA851;
  --border: rgba(200,168,75,0.18);
  --border-dim: rgba(200,168,75,0.08);
  --r: 14px;
  --r-lg: 20px;
}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }

body {
  font-family: 'DM Sans', sans-serif;
  background: var(--dark);
  color: var(--light);
  overflow-x: hidden;
}

h1,h2,h3,h4,h5 { font-family: 'Syne', sans-serif; }

/* ─── SCROLLBAR ─── */
::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: var(--dark2); }
::-webkit-scrollbar-thumb { background: var(--gold-d); border-radius: 3px; }

/* ─── NAV ─── */
nav {
  position: fixed; top: 0; left: 0; right: 0;
  z-index: 100;
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 40px;
  height: 68px;
  background: rgba(4,8,15,0.85);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--border-dim);
}

.nav-logo {
  display: flex; align-items: center; gap: 10px;
  text-decoration: none;
}
.nav-logo-icon {
  width: 36px; height: 36px;
  background: linear-gradient(135deg, var(--gold), var(--gold-l));
  border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
  font-family: 'Syne', sans-serif;
  font-weight: 800; font-size: 13px;
  color: var(--dark);
  letter-spacing: -0.5px;
}
.nav-logo-text {
  font-family: 'Syne', sans-serif;
  font-weight: 700; font-size: 13px;
  color: var(--white);
  line-height: 1.2;
  letter-spacing: -0.3px;
}
.nav-logo-text span { color: var(--gold); display: block; font-size: 9px; font-weight: 400; letter-spacing: 1.5px; text-transform: uppercase; }

.nav-links { display: flex; align-items: center; gap: 6px; list-style: none; }
.nav-links a {
  color: var(--muted); text-decoration: none;
  font-size: 13px; font-weight: 500;
  padding: 7px 14px; border-radius: 8px;
  transition: all 0.2s;
}
.nav-links a:hover { color: var(--white); background: rgba(255,255,255,0.04); }
.nav-links a.active { color: var(--gold); }

.nav-cta {
  display: flex; align-items: center; gap: 8px;
}
.btn-consult {
  padding: 9px 20px;
  border: 1px solid var(--border);
  border-radius: 50px;
  color: var(--gold);
  font-size: 12px; font-weight: 700;
  text-decoration: none;
  transition: all 0.2s;
  letter-spacing: 0.3px;
  font-family: 'Syne', sans-serif;
}
.btn-consult:hover { background: rgba(200,168,75,0.08); }

.btn-wa-nav {
  padding: 9px 20px;
  background: var(--green);
  border-radius: 50px;
  color: #fff;
  font-size: 12px; font-weight: 700;
  text-decoration: none;
  display: flex; align-items: center; gap: 6px;
  transition: all 0.2s;
  font-family: 'Syne', sans-serif;
  letter-spacing: 0.3px;
}
.btn-wa-nav:hover { background: var(--green-d); transform: translateY(-1px); }

@media(max-width:768px){
  nav { padding: 0 20px; }
  .nav-links { display: none; }
}

/* ─── PÁGINAS (SPA) ─── */
.page { display: none; padding-top: 68px; min-height: 100vh; }
.page.active { display: block; }

/* ─── HERO ─── */
.hero {
  position: relative;
  min-height: calc(100vh - 68px);
  display: flex; align-items: center; justify-content: center;
  text-align: center;
  padding: 80px 24px;
  overflow: hidden;
}

.hero-bg {
  position: absolute; inset: 0;
  background:
    radial-gradient(ellipse 70% 60% at 50% 30%, rgba(200,168,75,0.1) 0%, transparent 65%),
    radial-gradient(ellipse 50% 40% at 80% 70%, rgba(200,168,75,0.05) 0%, transparent 60%),
    var(--dark);
}
.hero-grid {
  position: absolute; inset: 0;
  background-image:
    linear-gradient(rgba(200,168,75,0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(200,168,75,0.04) 1px, transparent 1px);
  background-size: 56px 56px;
  mask-image: radial-gradient(ellipse 90% 90% at 50% 50%, black, transparent);
}

.hero-inner { position: relative; z-index: 1; max-width: 860px; }

.hero-tag {
  display: inline-flex; align-items: center; gap: 8px;
  background: rgba(200,168,75,0.1);
  border: 1px solid rgba(200,168,75,0.25);
  color: var(--gold-l);
  font-size: 11px; font-weight: 700;
  letter-spacing: 2px; text-transform: uppercase;
  padding: 6px 18px; border-radius: 50px;
  margin-bottom: 32px;
  animation: fadeUp 0.6s ease both;
}
.hero-tag::before {
  content: '';
  width: 6px; height: 6px;
  background: var(--green);
  border-radius: 50%;
  animation: pulse 2s infinite;
}
@keyframes pulse { 0%,100%{opacity:1;transform:scale(1)}50%{opacity:0.4;transform:scale(1.5)} }

.hero h1 {
  font-size: clamp(2.6rem, 6.5vw, 5rem);
  font-weight: 800;
  line-height: 1.04;
  letter-spacing: -2.5px;
  color: var(--white);
  margin-bottom: 20px;
  animation: fadeUp 0.7s 0.1s ease both;
}
.hero h1 em { font-style: normal; color: var(--gold); }

.hero-sub {
  font-size: clamp(1rem, 2vw, 1.15rem);
  color: var(--muted);
  line-height: 1.75;
  max-width: 600px;
  margin: 0 auto 40px;
  font-weight: 300;
  animation: fadeUp 0.7s 0.2s ease both;
}

.hero-btns {
  display: flex; flex-wrap: wrap;
  gap: 14px; justify-content: center;
  animation: fadeUp 0.7s 0.3s ease both;
}

.btn-primary {
  display: inline-flex; align-items: center; gap: 10px;
  background: linear-gradient(135deg, var(--gold), var(--gold-l));
  color: var(--dark);
  font-family: 'Syne', sans-serif;
  font-weight: 800; font-size: 14px;
  padding: 16px 32px; border-radius: 50px;
  text-decoration: none;
  transition: all 0.25s;
  box-shadow: 0 8px 32px rgba(200,168,75,0.3);
  cursor: pointer; border: none;
}
.btn-primary:hover { transform: translateY(-2px); box-shadow: 0 14px 40px rgba(200,168,75,0.45); }

.btn-secondary {
  display: inline-flex; align-items: center; gap: 10px;
  border: 1px solid var(--border);
  color: var(--light);
  font-family: 'Syne', sans-serif;
  font-weight: 600; font-size: 14px;
  padding: 16px 28px; border-radius: 50px;
  text-decoration: none;
  background: rgba(200,168,75,0.05);
  transition: all 0.25s;
  cursor: pointer;
}
.btn-secondary:hover { border-color: var(--gold); color: var(--gold); background: rgba(200,168,75,0.08); }

.hero-stats {
  display: flex; gap: 0;
  justify-content: center;
  margin-top: 72px;
  animation: fadeUp 0.7s 0.4s ease both;
}
.stat { text-align: center; padding: 0 40px; position: relative; }
.stat + .stat::before {
  content: '';
  position: absolute; left: 0; top: 10%; bottom: 10%;
  width: 1px; background: var(--border);
}
.stat-n {
  font-family: 'Syne', sans-serif;
  font-size: 2.4rem; font-weight: 800;
  color: var(--gold); line-height: 1;
}
.stat-l { font-size: 11px; color: var(--muted); margin-top: 5px; letter-spacing: 0.5px; }

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ─── SECTION COMMONS ─── */
.section { padding: 100px 24px; }
.container { max-width: 1100px; margin: 0 auto; }
.section-tag { font-size: 11px; font-weight: 700; letter-spacing: 2.5px; text-transform: uppercase; color: var(--gold); margin-bottom: 14px; }
.section-title { font-size: clamp(1.9rem, 4vw, 2.9rem); font-weight: 800; letter-spacing: -1.5px; line-height: 1.1; color: var(--white); margin-bottom: 16px; }
.section-desc { color: var(--muted); font-size: 1rem; line-height: 1.8; max-width: 520px; font-weight: 300; }
.gold-pill {
  display: inline-block;
  background: rgba(200,168,75,0.12);
  border: 1px solid rgba(200,168,75,0.25);
  color: var(--gold-l); font-size: 10px; font-weight: 700;
  letter-spacing: 1px; text-transform: uppercase;
  padding: 4px 12px; border-radius: 50px;
  margin-bottom: 8px;
}

/* ─── NICHES ─── */
.niches-section { background: var(--dark2); }
.niches-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px; margin-top: 56px;
}
.niche-card {
  background: var(--dark3);
  border: 1px solid var(--border-dim);
  border-radius: var(--r-lg);
  overflow: hidden;
  transition: all 0.35s;
  cursor: pointer; position: relative;
}
.niche-card:hover { border-color: var(--border); transform: translateY(-5px); box-shadow: 0 20px 60px rgba(0,0,0,0.5); }
.niche-card::before {
  content: '';
  position: absolute; top: 0; left: 0; right: 0; height: 2px;
  background: linear-gradient(90deg, transparent, var(--gold), transparent);
  opacity: 0; transition: opacity 0.3s;
}
.niche-card:hover::before { opacity: 1; }

.niche-img {
  width: 100%; height: 180px;
  object-fit: cover;
  display: block;
  filter: saturate(0.7) brightness(0.75);
  transition: filter 0.4s;
}
.niche-card:hover .niche-img { filter: saturate(0.9) brightness(0.85); }

.niche-body { padding: 24px; }
.niche-badge { display: inline-block; background: rgba(200,168,75,0.12); border: 1px solid rgba(200,168,75,0.2); color: var(--gold-l); font-size: 9px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; padding: 3px 10px; border-radius: 50px; margin-bottom: 10px; }
.niche-card h3 { font-size: 1.15rem; font-weight: 700; color: var(--white); margin-bottom: 8px; letter-spacing: -0.3px; }
.niche-card p { font-size: 13px; color: var(--muted); line-height: 1.7; margin-bottom: 18px; }
.niche-link {
  display: inline-flex; align-items: center; gap: 6px;
  font-family: 'Syne', sans-serif;
  font-size: 12px; font-weight: 700;
  color: var(--gold); text-decoration: none;
  letter-spacing: 0.3px;
  transition: gap 0.2s;
}
.niche-link:hover { gap: 10px; }

/* ─── SOLUCOES ─── */
.sol-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 18px; margin-top: 56px;
}
.sol-card {
  background: var(--dark3);
  border: 1px solid var(--border-dim);
  border-radius: var(--r-lg);
  padding: 30px;
  transition: all 0.3s;
  position: relative; overflow: hidden;
}
.sol-card:hover { border-color: rgba(200,168,75,0.3); transform: translateY(-3px); }
.sol-icon {
  width: 52px; height: 52px;
  border-radius: 12px;
  background: rgba(200,168,75,0.1);
  display: flex; align-items: center; justify-content: center;
  font-size: 22px; margin-bottom: 20px;
}
.sol-card h3 { font-size: 1.05rem; font-weight: 700; color: var(--white); margin-bottom: 8px; letter-spacing: -0.2px; }
.sol-card p { font-size: 13px; color: var(--muted); line-height: 1.7; }
.sol-tag { display: inline-block; margin-top: 16px; background: rgba(200,168,75,0.08); border: 1px solid rgba(200,168,75,0.15); color: var(--gold-l); font-size: 10px; font-weight: 700; letter-spacing: 0.8px; text-transform: uppercase; padding: 3px 10px; border-radius: 50px; }

/* ─── METRIC ─── */
.metric-band {
  background: linear-gradient(135deg, rgba(200,168,75,0.12) 0%, rgba(200,168,75,0.04) 100%);
  border: 1px solid var(--border);
  border-radius: var(--r-lg);
  padding: 60px 48px;
  text-align: center;
  margin-top: 56px;
  position: relative; overflow: hidden;
}
.metric-band::before {
  content: '';
  position: absolute; top: -50%; left: -50%;
  width: 200%; height: 200%;
  background: radial-gradient(circle, rgba(200,168,75,0.06) 0%, transparent 60%);
  pointer-events: none;
}
.metric-num { font-family: 'Syne', sans-serif; font-size: 5rem; font-weight: 800; color: var(--gold); line-height: 1; }
.metric-label { font-size: 1.2rem; font-weight: 700; color: var(--white); margin: 12px 0 8px; font-family: 'Syne', sans-serif; letter-spacing: -0.5px; }
.metric-sub { font-size: 14px; color: var(--muted); max-width: 480px; margin: 0 auto; line-height: 1.7; }

/* ─── COMO FUNCIONA ─── */
.steps { display: flex; flex-direction: column; gap: 0; margin-top: 56px; }
.step {
  display: grid;
  grid-template-columns: 160px 1fr;
  gap: 0;
  padding: 48px 0;
  border-bottom: 1px solid var(--border-dim);
  position: relative;
  align-items: start;
}
.step:last-child { border-bottom: none; }
.step-num {
  font-family: 'Syne', sans-serif;
  font-size: 5rem; font-weight: 800;
  color: rgba(200,168,75,0.12);
  line-height: 1;
  padding-top: 4px;
  letter-spacing: -3px;
}
.step-content {}
.step-tag { font-size: 10px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: var(--gold); margin-bottom: 10px; }
.step h3 { font-size: 1.6rem; font-weight: 800; color: var(--white); letter-spacing: -0.8px; margin-bottom: 14px; line-height: 1.15; }
.step p { font-size: 14px; color: var(--muted); line-height: 1.8; font-weight: 300; max-width: 560px; margin-bottom: 20px; }
.step-features { display: flex; flex-wrap: wrap; gap: 8px; }
.step-feat {
  display: inline-flex; align-items: center; gap: 6px;
  background: var(--dark3);
  border: 1px solid var(--border-dim);
  border-radius: 8px;
  padding: 6px 12px;
  font-size: 11px; font-weight: 600;
  color: var(--light);
}
.step-feat::before { content: '✦'; color: var(--gold); font-size: 8px; }

.step-status {
  display: inline-flex; align-items: center; gap: 6px;
  background: rgba(37,211,102,0.08);
  border: 1px solid rgba(37,211,102,0.2);
  color: var(--green);
  font-size: 10px; font-weight: 700;
  letter-spacing: 0.8px; text-transform: uppercase;
  padding: 5px 12px; border-radius: 50px;
  margin-top: 16px;
}
.step-status::before { content: ''; width: 5px; height: 5px; background: var(--green); border-radius: 50%; animation: pulse 2s infinite; }

@media(max-width:640px){ .step { grid-template-columns: 1fr; } .step-num { font-size: 3rem; } }

/* ─── PRECISION BAND ─── */
.precision {
  background: var(--dark2);
  border-top: 1px solid var(--border-dim);
  border-bottom: 1px solid var(--border-dim);
  padding: 80px 24px;
  text-align: center;
}
.precision-tag { font-size: 10px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: var(--green); margin-bottom: 16px; display: flex; align-items: center; justify-content: center; gap: 8px; }
.precision-tag::before, .precision-tag::after { content: ''; flex: 1; max-width: 60px; height: 1px; background: rgba(37,211,102,0.25); }
.precision h2 { font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 800; color: var(--white); letter-spacing: -1.5px; margin-bottom: 16px; }
.precision h2 em { font-style: normal; color: var(--gold); }
.precision p { font-size: 1.05rem; color: var(--muted); max-width: 560px; margin: 0 auto 40px; line-height: 1.75; font-weight: 300; }

/* ─── CTA FINAL ─── */
.cta-final {
  padding: 100px 24px;
  text-align: center;
  position: relative; overflow: hidden;
}
.cta-final-bg {
  position: absolute; inset: 0;
  background: radial-gradient(ellipse 60% 70% at 50% 50%, rgba(200,168,75,0.08) 0%, transparent 70%);
}
.cta-final-inner { position: relative; z-index: 1; }
.cta-final h2 { font-size: clamp(2rem, 4.5vw, 3.2rem); font-weight: 800; letter-spacing: -1.5px; color: var(--white); margin-bottom: 14px; }
.cta-final h2 em { font-style: normal; color: var(--gold); }
.cta-final p { font-size: 1.05rem; color: var(--muted); max-width: 500px; margin: 0 auto 40px; line-height: 1.75; font-weight: 300; }

/* ─── FOOTER ─── */
footer {
  background: var(--dark);
  border-top: 1px solid var(--border-dim);
  padding: 48px 40px 32px;
}
.footer-inner {
  max-width: 1100px; margin: 0 auto;
  display: grid; grid-template-columns: 2fr 1fr 1fr;
  gap: 48px; margin-bottom: 40px;
}
.footer-brand-desc { font-size: 13px; color: var(--muted); line-height: 1.8; margin-top: 14px; max-width: 300px; }
.footer-col h5 { font-size: 10px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: var(--muted); margin-bottom: 16px; }
.footer-col ul { list-style: none; display: flex; flex-direction: column; gap: 10px; }
.footer-col a { font-size: 13px; color: var(--light); text-decoration: none; transition: color 0.2s; }
.footer-col a:hover { color: var(--gold); }
.footer-bottom { max-width: 1100px; margin: 0 auto; padding-top: 24px; border-top: 1px solid var(--border-dim); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; }
.footer-bottom p { font-size: 12px; color: var(--muted); }
.footer-bottom a { color: var(--gold); text-decoration: none; }

@media(max-width:640px){ .footer-inner { grid-template-columns: 1fr; gap: 32px; } }

/* ─── WA FLOAT ─── */
.float-wa {
  position: fixed; bottom: 28px; right: 24px;
  z-index: 999;
  display: flex; align-items: center; gap: 10px;
  background: var(--green);
  color: #fff;
  font-family: 'Syne', sans-serif;
  font-weight: 700; font-size: 13px;
  padding: 14px 22px 14px 18px;
  border-radius: 50px;
  text-decoration: none;
  box-shadow: 0 8px 32px rgba(37,211,102,0.45);
  animation: waPop 0.6s 1s ease both;
  transition: transform 0.2s, box-shadow 0.2s;
}
.float-wa:hover { transform: scale(1.04); box-shadow: 0 12px 40px rgba(37,211,102,0.6); }
.float-wa svg { width: 22px; height: 22px; }
@keyframes waPop { from{opacity:0;transform:scale(0.6) translateY(20px)}to{opacity:1;transform:scale(1) translateY(0)} }
@media(max-width:480px){ .float-wa span { display: none; } .float-wa { padding: 16px; border-radius: 50%; } }

/* ─── DIAGNÓSTICO FORM ─── */
.diag-section { background: var(--dark2); }
.diag-box {
  background: var(--dark3);
  border: 1px solid var(--border);
  border-radius: var(--r-lg);
  padding: 48px;
  max-width: 680px;
  margin: 0 auto;
  position: relative; overflow: hidden;
}
.diag-box::before {
  content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px;
  background: linear-gradient(90deg, var(--gold-d), var(--gold), var(--gold-l), var(--gold));
}
.diag-input-wrap { position: relative; margin-bottom: 16px; }
.diag-input {
  width: 100%;
  background: var(--dark2);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 16px 20px;
  color: var(--white);
  font-family: 'DM Sans', sans-serif;
  font-size: 15px;
  outline: none;
  transition: border-color 0.2s;
}
.diag-input:focus { border-color: var(--gold); }
.diag-input::placeholder { color: var(--muted); }
.diag-note { font-size: 12px; color: var(--muted); margin-bottom: 24px; }
.diag-note strong { color: var(--gold-l); }

/* resultados simulados */
.diag-results { display: none; margin-top: 32px; }
.diag-results.show { display: block; animation: fadeUp 0.4s ease both; }
.result-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 24px; }
.result-score { font-family: 'Syne', sans-serif; font-size: 3rem; font-weight: 800; color: var(--gold); line-height: 1; }
.result-score span { font-size: 1rem; color: var(--muted); font-weight: 400; font-family: 'DM Sans', sans-serif; }
.result-label { font-size: 13px; color: var(--muted); margin-top: 4px; }
.result-status { background: rgba(200,168,75,0.1); border: 1px solid rgba(200,168,75,0.25); border-radius: 10px; padding: 12px 18px; font-size: 12px; font-weight: 700; color: var(--gold-l); letter-spacing: 0.5px; }

.check-list { display: flex; flex-direction: column; gap: 10px; margin-bottom: 28px; }
.check-item { display: flex; align-items: center; gap: 12px; padding: 12px 16px; background: var(--dark2); border-radius: 10px; font-size: 13px; }
.check-item.ok { border-left: 3px solid var(--green); color: var(--light); }
.check-item.warn { border-left: 3px solid #F59E0B; color: var(--light); }
.check-item.fail { border-left: 3px solid #EF4444; color: var(--light); }
.check-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
.ok .check-dot { background: var(--green); }
.warn .check-dot { background: #F59E0B; }
.fail .check-dot { background: #EF4444; }








    

MD


    


      Mkt Digital Para Empresa Local
      Sumaré & Campinas — SP
    


    

Soluções


    

Como Funciona


    

Diagnóstico


    Área do Consultor
    
      
      WhatsApp
    













  

  


    


    


    


      

Diagnóstico Google Meu Negócio · 2025


      

Descubra por que seu negócio
não aparece no Google.


      

Analisamos mais de 15 pontos vitais do seu perfil e entregamos um diagnóstico profissional para você dominar Sumaré, Campinas e região.


      


        
          ⚡ Analisar Agora — Grátis
        
        
          Como funciona →
        
      


      


        


          

+200


          

Negócios Analisados


        


        


          

15+


          

Pontos de Auditoria


        


        


          

10×


          

Mais Visibilidade


        


        


          

5★


          

Avaliação Google


        


      


    



  

  


    


      

Segmentos Dominantes


      

Soluções sob medida para
o seu tipo de negócio.


      

Não importa o setor, o topo do Google em Sumaré e Campinas é onde o lucro acontece.



```
  



    


      
      


        

Alta Demanda


        

Médicos & Clínicas


        

Apareça quando o paciente buscar especialidades médicas em Sumaré e Campinas. Aumente sua agenda de consultas.


        Dominar agora →
      


    



    


      
      


        

Alto Valor


        

Dentistas & Ortodontistas


        

Destaque-se nas buscas por implante, clareamento e invisalign. Converta buscas em consultas agendadas.


        Dominar agora →
      


    



    


      
      


        

Confiança Total


        

Advogados & Escritórios


        

Seja encontrado por quem precisa de assistência jurídica agora. Estratégia conforme ética da OAB.


        Dominar agora →
      


    



    


      
      


        

Crescimento


        

Nutricionistas & Fisioterapeutas


        

Posicionamento para saúde e bem-estar. Conteúdo que gera autoridade e preenche sua agenda.


        Dominar agora →
      


    



    


      
      


        

Autoridade


        

Engenheiros & Construtores


        

Presença digital para geração de orçamentos e autoridade técnica no mercado regional.


        Dominar agora →
      


    



    


      
      


        

Urgência


        

Serviços Locais em Geral


        

Qualquer negócio local em Sumaré e Campinas. Seja encontrado por quem precisa agora, na sua região.


        Dominar agora →
      


    



  


```

  



  

  


    


    


      

Próximo Passo


      

Pronto para dominar o Google
na sua região?


      

Receba um diagnóstico completo do seu perfil agora mesmo — gratuito, sem compromisso.


      


        ⚡ Iniciar Diagnóstico Grátis
        💬 Falar com Consultor
      


    

















  


    


      

Tecnologia de Elite para SEO Local


      

Domine o Google
Na Sua Região.


      

A solução definitiva para profissionais e negócios locais que buscam transformar perfis frios do Google em máquinas de geração de leads em Sumaré e Campinas.


    



  


    


      



```
    


      

📍


      

Auditoria de Perfil Elite


      

Varredura em 15+ pontos de otimização do Google Meu Negócio para identificar falhas críticas de conversão no seu perfil.


      Google Meu Negócio
    



    


      

⚔️


      

Arena Competitiva


      

Análise em tempo real dos seus concorrentes na sua categoria e região. Descubra por que eles estão ganhando cliques e como superá-los.


      Benchmarking Local
    



    


      

🗺️


      

Mapa de Posicionamento


      

Visualize exatamente onde seu negócio aparece nas buscas locais em cada bairro de Sumaré e Campinas.


      Heatmap Local
    



    


      

⭐


      

Gestão Proativa de Avaliações


      

Sistema de resposta estratégica focado em SEO e geração de autoridade no Google Maps para seu segmento.


      Reputação Digital
    



    


      

📄


      

Propostas Comerciais


      

Gere propostas comerciais profissionais com sua marca em minutos, prontas para fechar novos contratos.


      Smart Proposals
    



    


      

📊


      

Business Intelligence


      

Relatórios de performance com dados reais de chamadas, rotas e visualizações direto do Google.


      Dados Reais
    



  



  


    

10×


    

Aumento Médio em Engajamento Local


    

Negócios otimizados pela Mkt Digital Para Empresa Local recebem até 10x mais cliques em "Rota" e "Ligar" no Google Maps.


```

  



  

  


    


    


      

Pronto para elevar seu
jogo no Google Local?


      

Comece com um diagnóstico gratuito do seu perfil agora mesmo.


      


        ⚡ Começar Varredura Grátis
        💬 Falar com Consultor
      


    

















  


    


      

Nossa Metodologia


      

A Ciência por trás da
Primeira Página.


      

Entenda como nossa metodologia processa cada ponto de dados do Google para entregar o diagnóstico mais preciso do mercado local em Sumaré e Campinas.


    



  


    


      



```
    


      

01


      


        

Passo 1


        

Busca Inteligente


        

"Nossa equipe se conecta diretamente ao banco de dados do Google. Basta informar o nome do negócio para iniciar a identificação completa do perfil e toda a presença digital."


        


          Identificação de perfil
          Localização georreferenciada
          Análise de metadados
          Processamento em tempo real
        


        

Varredura de Metadados: Ativa


      


    



    


      

02


      


        

Passo 2


        

Varredura Profunda — Raio-X


        

"Executamos uma auditoria em 15+ pontos críticos: fotos, categorias, avaliações, horários, descrição e metadados de autoridade. Nada passa despercebido."


        


          Análise de fotos e vídeos
          Volume de avaliações
          Integridade de dados
          Categorias estratégicas
        


        

Varredura de Metadados: Ativa


      


    



    


      

03


      


        

Passo 3


        

Arena de Concorrência


        

"Identificamos automaticamente os top 3 concorrentes diretos no raio de atuação em Sumaré e Campinas e calculamos o gap de autoridade entre eles e o seu negócio."


        


          Benchmarking local
          Mapeamento de rivais
          Comparação de rating
          Gap de autoridade
        


        

Varredura de Metadados: Ativa


      


    



    


      

04


      


        

Passo 4


        

Estratégia & Conversão


        

"Geramos um plano de ação completo com sugestões de posts, respostas otimizadas para avaliações e uma proposta comercial de alto impacto pronta para implementação."


        


          Plano de posts SEO
          Respostas estratégicas
          Google Ads local
          Relatório PDF completo
        


        

Varredura de Metadados: Ativa


      


    



  


```

  



  

  


    

Precisão de 99.9%


    

O Fim das Suposições.


    

"Não dizemos ao seu cliente o que achamos que está errado. Mostramos exatamente o que o algoritmo do Google está vendo — com dados reais."


    


      ⚡ Realizar Varredura Agora
    

















  


    


      


        

Auditoria Google Meu Negócio · 2025


        

Descubra por que seu negócio
não aparece no Google.


        

Analisamos 15+ pontos vitais do seu perfil e entregamos um diagnóstico profissional para você dominar sua região.


      



```
  



    

Análise Gratuita e Instantânea


    

Qual é o nome do seu negócio?


    

Digite o nome como aparece no Google para iniciarmos a varredura completa.



    


      
    


    


      
    


    


      
    



    


      Grátis. Sem cadastro. Diagnóstico completo em segundos.

      Atendemos Sumaré, Campinas e toda a região metropolitana.
    



    
      ⚡ Iniciar Varredura Completa
    

    
    


      



      


        


          

62 / 100


          

Pontuação de Visibilidade Local


        


        

⚠️ Perfil com Oportunidades Críticas


      



      


        

 Perfil GMN criado e verificado


        

 Horário de funcionamento preenchido


        

 Categoria principal definida


        

 Descrição com poucas palavras-chave locais


        

 Volume de fotos abaixo do ideal (menos de 20)


        

 Posts no perfil desatualizados (mais de 30 dias)


        

 Avaliações sem respostas do proprietário


        

 Categorias secundárias não configuradas


        

 Sem integração com Google Ads local


      



      


        Diagnóstico concluído. Identificamos oportunidades que estão custando clientes todos os dias para seus concorrentes. Nossa equipe pode resolver isso para você.
      



      


        
          💬 Receber Plano de Ação no WhatsApp
        
        
          🌐 Conhecer Todos os Nossos Serviços
        
      


    



  


```

  












    


      


        

MD


        


          Mkt Digital Para Empresa Local
          Sumaré & Campinas — SP
        


      


      

Posicionamos sua marca. Conquistamos sua região. Especialistas em Google Meu Negócio e Google Ads para profissionais liberais e negócios locais.


    


    


      

Navegação


      


        

Início


        

Soluções


        

Como Funciona


        

Diagnóstico Grátis


      


    


    


      

Contato


      


        

WhatsApp: (19) 9 9999-9999


        

mktempresalocal.lovable.app


        

Sumaré & Campinas — SP


        

Seg–Sex: 08:00–17:00


      


    


    

© 2025 Mkt Digital Para Empresa Local · Sumaré e Campinas — SP · Todos os direitos reservados.


    

mktempresalocal.lovable.app





Falar no WhatsApp

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://marketing-digitalparaempresalocal.vercel.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/1bf1d2fe-687d-46a0-941b-a8fff6279709).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
