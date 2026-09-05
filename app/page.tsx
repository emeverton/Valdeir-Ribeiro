import { TrackedExternalLink } from "./components/TrackedExternalLink";

const amazonUrl = "https://www.amazon.com.br/s?k=Quanto+Custa+Sua+Paz+Valdeir+Ribeiro";

const pillars = [
  { number: "01", title: "Perdão", copy: "Romper com o peso emocional de dores que já deveriam ter ficado para trás." },
  { number: "02", title: "Reconciliação", copy: "Olhar para a própria história com fé, consciência e maturidade." },
  { number: "03", title: "Liberdade", copy: "Seguir em frente sem permitir que o passado continue decidindo o presente." },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand-logo" href="#inicio" aria-label="Valdeir Ribeiro, início"><img src="/valdeir-ribeiro-logo.png" alt="Valdeir Ribeiro" /></a>
        <nav aria-label="Navegação principal">
          <a href="#livro">O livro</a><a href="#autor">O autor</a>
          <TrackedExternalLink className="header-order" href={amazonUrl} target="_blank" rel="noreferrer" intent="purchase" cta="header_comprar">Comprar agora <span>↗</span></TrackedExternalLink>
        </nav>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-grain" />
        <div className="hero-book-wrap">
          <span className="outline-question" aria-hidden="true">?</span>
          <div className="hero-book"><div className="book-spine" /><img src="/livro-capa.webp" alt="Capa do livro Quanto custa sua paz?, de Valdeir Ribeiro" /></div>
          <p className="book-caption">Livro impresso, 120 páginas</p>
        </div>
        <div className="hero-content">
          <p className="section-kicker">Novo lançamento, 2026</p>
          <h1><span>Quanto custa</span><strong>sua paz?</strong></h1>
          <p className="hero-genre">Uma jornada de perdão, cura e transformação.</p>
          <blockquote>“A paz que eu encontrei<br />pode alcançar você.”<cite>Valdeir Ribeiro</cite></blockquote>
          <div className="hero-order-row">
            <TrackedExternalLink className="primary-link" href={amazonUrl} target="_blank" rel="noreferrer" intent="purchase" cta="hero_amazon">Comprar na Amazon <span>↗</span></TrackedExternalLink>
            <div><small>Impresso</small><b>R$ 89,90</b></div><div><small>Digital</small><b>Kindle</b></div>
          </div>
        </div>
        <a className="hero-scroll" href="#livro"><span>Descubra a história</span><i>↓</i></a>
      </section>

      <section className="about" id="livro">
        <div className="section-rail"><span>A história</span><i>01</i></div>
        <div className="about-heading">
          <p className="section-kicker red">Sobre o livro</p>
          <h2><span>Até quando o passado</span><span>continuará decidindo</span><em>o seu presente?</em></h2>
        </div>
        <div className="about-copy">
          <p className="lead"><strong>Quanto custa sua paz?</strong> nasceu de uma reflexão simples, mas incômoda: quanto tempo, energia e felicidade uma pessoa pode perder carregando mágoas, conflitos e situações que já deveriam ter ficado para trás?</p>
          <div className="about-copy-grid">
            <p>Neste livro, Valdeir Ribeiro convida o leitor a refletir sobre o preço emocional de permanecer preso ao passado e mostra como o perdão pode se tornar um caminho de cura, reconciliação e liberdade interior.</p>
            <p>Mais do que oferecer respostas prontas, a obra propõe uma jornada de autoconhecimento, fé e transformação, um convite para seguir em frente com leveza, consciência e paz.</p>
          </div>
        </div>
        <div className="about-art" aria-hidden="true">
          <span className="art-index">01</span>
          <span className="art-statement">Quando o perdão entra,<br /><em>o peso perde o lugar.</em></span>
          <span className="art-copy"><b>PERDÃO</b><b>CURA</b><b>LIBERDADE</b></span>
        </div>
      </section>

      <section className="pillars">
        <div className="pillars-intro"><p className="section-kicker">Dentro da jornada</p><h2>Três movimentos.<br /><em>Uma nova direção.</em></h2></div>
        <div className="pillar-list">{pillars.map((pillar) => <article key={pillar.number}><span>{pillar.number}</span><h3>{pillar.title}</h3><p>{pillar.copy}</p></article>)}</div>
      </section>

      <section className="pullquote">
        <p className="section-kicker">Uma pergunta capaz de mudar tudo</p>
        <blockquote>“Quanto custa continuar carregando dores, mágoas e feridas que já deveriam ter ficado para trás?”</blockquote>
        <TrackedExternalLink className="round-arrow" href={amazonUrl} target="_blank" rel="noreferrer" aria-label="Comprar o livro na Amazon" intent="purchase" cta="pullquote_amazon">↗</TrackedExternalLink>
      </section>

      <section className="story-cta">
        <div><p className="section-kicker red">Entre nesta história</p><h2>O perdão não muda o que aconteceu.<br /><em>Muda quem você se torna depois.</em></h2></div>
        <div className="story-cta-action"><p>Comece hoje uma jornada de cura, reconciliação e liberdade interior.</p><TrackedExternalLink className="primary-link dark" href={amazonUrl} target="_blank" rel="noreferrer" intent="purchase" cta="story_comprar">Comprar agora <span>↗</span></TrackedExternalLink></div>
      </section>

      <section className="author" id="autor">
        <div className="author-media"><img src="/valdeir-ribeiro-upscaled.webp" alt="Retrato de Valdeir Ribeiro, autor de Quanto custa sua paz?" /><span className="author-index">03</span></div>
        <div className="author-content">
          <div className="author-topline"><span>O autor</span><i>Valdeir Ribeiro</i></div>
          <p className="section-kicker red">Empresário, escritor e homem de fé</p><h2>Sobre<br /><em>Valdeir Ribeiro</em></h2>
          <p className="author-lead">Conhecido por uma trajetória de vida marcada por superações e conquistas, Valdeir encontrou na fé cristã a força para superar obstáculos e libertar o perdão.</p>
          <p>Sua história é um testemunho vivo do poder de Deus para restaurar vidas e transformar destinos. Hoje, dedica sua caminhada a inspirar pessoas a encontrarem propósito em meio às dificuldades, mostrando que, com fé, é possível reconstruir e seguir em frente.</p>
          <TrackedExternalLink className="social-link" href="https://www.instagram.com/eusouvaldeirribeiro/" target="_blank" rel="noreferrer" intent="social" cta="author_instagram">Siga @eusouvaldeirribeiro <span>↗</span></TrackedExternalLink>
        </div>
      </section>

      <section className="final-cta">
        <div className="final-book"><img src="/livro-capa.webp" alt="Livro Quanto custa sua paz?" /></div>
        <div className="final-copy"><p className="section-kicker">Já disponível</p><h2>Quanto custa<br /><em>sua paz?</em></h2><p>A jornada do perdão que transforma vidas.</p><div className="final-meta"><span>Livro impresso, R$ 89,90</span><span>eBook Kindle</span></div><TrackedExternalLink className="primary-link light" href={amazonUrl} target="_blank" rel="noreferrer" intent="purchase" cta="final_amazon">Comprar na Amazon <span>↗</span></TrackedExternalLink></div>
      </section>

      <footer><div className="wordmark"><span>Valdeir</span><b>Ribeiro</b></div><p>Quanto custa sua paz?, a jornada do perdão que transforma vidas.</p><p>© 2026, todos os direitos reservados</p></footer>
    </main>
  );
}
