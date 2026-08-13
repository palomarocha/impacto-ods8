/* Horizonte Cívico: página editorial assimétrica, humana e orientada à ação. */
import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, MoveUpRight, Play, Plus, X } from "lucide-react";

const heroImage = "/manus-storage/ods8-hero_9e938918.jpg";
const workImage = "/manus-storage/ods8-work_2916f50c.jpg";
const innovationImage = "/manus-storage/ods8-innovation_5f13ae62.jpg";
const communityImage = "/manus-storage/ods8-community_a1c8f42a.jpg";
const markImage = "/manus-storage/ods8-mark_c789e1de.png";

const pillars = [
  { number: "01", title: "Trabalho decente", copy: "Ambientes seguros, direitos respeitados e oportunidades que reconhecem o valor de cada pessoa.", accent: "terra" },
  { number: "02", title: "Empreender melhor", copy: "Pequenos negócios e novas ideias com acesso a conhecimento, rede e condições para crescer.", accent: "lime" },
  { number: "03", title: "Inovar com propósito", copy: "Tecnologia e criatividade orientadas para resolver desafios reais e abrir caminhos inclusivos.", accent: "sky" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <main className="site-shell">
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <button className="brand" onClick={() => scrollTo("top")} aria-label="Voltar ao início">
          <img src={markImage} alt="" />
          <span>ODS<span>8</span></span>
        </button>
        <nav className="desktop-nav" aria-label="Navegação principal">
          <button onClick={() => scrollTo("agenda")}>A agenda</button>
          <button onClick={() => scrollTo("pilares")}>Pilares</button>
          <button onClick={() => scrollTo("manifesto")}>Manifesto</button>
        </nav>
        <button className="header-cta" onClick={() => scrollTo("acao")}>Fazer parte <ArrowUpRight size={16} /></button>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        {menuOpen && <div className="mobile-nav"><button onClick={() => scrollTo("agenda")}>A agenda</button><button onClick={() => scrollTo("pilares")}>Pilares</button><button onClick={() => scrollTo("manifesto")}>Manifesto</button><button onClick={() => scrollTo("acao")}>Fazer parte <ArrowUpRight size={15} /></button></div>}
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> Objetivo de Desenvolvimento Sustentável · 08</div>
          <h1>Trabalho<br /><em>que move</em><br />o futuro.</h1>
          <p className="hero-intro">Emprego pleno e produtivo, empreendedorismo e inovação para que desenvolvimento também signifique oportunidade.</p>
          <button className="text-link" onClick={() => scrollTo("agenda")}>Ver onde o impacto começa <MoveUpRight size={18} /></button>
        </div>
        <div className="hero-visual">
          <img src={heroImage} alt="Empreendedores colaborando em uma oficina iluminada" />
          <div className="hero-note"><span>01</span><p>Um futuro sustentável<br />começa pelo trabalho.</p></div>
          <div className="hero-stamp"><span>ODS</span><strong>8</strong></div>
        </div>
        <div className="hero-bottom"><span>Scroll para explorar</span><ChevronDown size={17} /><span className="hero-index">01 — 04</span></div>
      </section>

      <section className="statement-band" id="agenda">
        <div className="section-kicker">A agenda <span>///</span> Por que importa</div><div className="progress-rail" aria-hidden="true"><span /></div>
        <div className="statement-grid">
          <p className="statement-big">Não basta criar crescimento.<br /><em>É preciso repartir possibilidades.</em></p>
          <div className="statement-side"><p>O ODS 8 conecta dignidade e dinamismo. Ele coloca pessoas no centro da economia — e inovação a serviço de uma vida melhor.</p><button className="circle-arrow" aria-label="Ler mais"><ArrowUpRight size={22} /></button></div>
        </div>
        <div className="impact-row"><div><strong>8.5</strong><span>Emprego pleno e trabalho decente para todas e todos.</span></div><div><strong>8.3</strong><span>Políticas que apoiam empreendedorismo e inovação.</span></div><div><strong>8.6</strong><span>Reduzir a proporção de jovens fora do trabalho ou estudo.</span></div></div>
      </section>

      <section className="pillars-section" id="pilares">
        <div className="section-heading"><div><div className="section-kicker">O que nos move <span>///</span></div><div className="progress-rail compact" aria-hidden="true"><span /></div><h2>Três frentes.<br /><em>Uma direção.</em></h2></div><p>Quando talento, oportunidade e coragem se encontram, o desenvolvimento deixa de ser promessa e vira prática.</p></div>
        <div className="pillars-list">{pillars.map((pillar) => <article className={`pillar-card ${pillar.accent}`} key={pillar.number}><div className="pillar-top"><span>{pillar.number}</span><Plus size={19} /></div><h3>{pillar.title}</h3><p>{pillar.copy}</p><a href="#acao">Explorar <ArrowUpRight size={15} /></a></article>)}</div>
      </section>

      <section className="feature-section">
        <div className="feature-image"><img src={workImage} alt="Empreendedora trabalhando em seu estúdio" /><div className="image-caption">Talento local, impacto real <span>↗</span></div></div>
        <div className="feature-copy"><div className="section-kicker">Histórias que inspiram <span>///</span></div><h2>Ideias não faltam.<br /><em>Acesso muda tudo.</em></h2><p>Em cada território, existe alguém criando uma solução, abrindo um negócio ou reinventando uma profissão. Nosso papel é aproximar essas pessoas das condições que fazem uma boa ideia avançar.</p><button className="outline-link" onClick={() => scrollTo("acao")}>Conheça os caminhos <ArrowUpRight size={17} /></button></div>
      </section>

      <section className="split-stories"><div className="story-copy"><div className="section-kicker">Inovação com propósito <span>///</span></div><h2>O novo só faz sentido quando <em>inclui mais gente.</em></h2><p>Empreender é imaginar outras formas de fazer. Inovar é garantir que elas cheguem a quem mais precisa.</p><div className="quote-mark">“</div></div><div className="story-images"><div className="story-image tall"><img src={innovationImage} alt="Fundadores colaborando em um laboratório de inovação" /><span>Conhecimento compartilhado</span></div><div className="story-image small"><img src={communityImage} alt="Grupo em uma cooperativa comunitária" /><span>Força coletiva</span></div></div></section>

      <section className="manifesto" id="manifesto"><div className="manifesto-label">Manifesto ODS 8</div><p>Que toda pessoa possa <em>criar, trabalhar</em> e prosperar com dignidade.</p><div className="manifesto-line" /></section>

      <section className="action-section" id="acao"><div className="action-top"><div><div className="section-kicker">Da intenção à ação <span>///</span></div><div className="progress-rail dark" aria-hidden="true"><span /></div></div><div className="action-mark"><img src={markImage} alt="" /></div></div><div className="action-grid"><h2>O futuro do trabalho<br />precisa de <em>você.</em></h2><div><p>Uma agenda global ganha força quando vira escolha cotidiana: na empresa, na escola, no território, na ideia que você decide colocar no mundo.</p><button className="solid-button" onClick={() => window.alert("Em breve: caminhos de participação do ODS 8.")}>Encontrar meu caminho <ArrowUpRight size={17} /></button></div></div></section>

      <footer className="site-footer"><div className="footer-brand"><img src={markImage} alt="" /><span>ODS<span>8</span></span></div><p>Emprego pleno e produtivo<br />Empreendedorismo e inovação</p><div className="footer-meta"><span>Desenvolvido por Paloma Rocha</span><span>© 2026 · ODS 8</span></div></footer>
    </main>
  );
}
