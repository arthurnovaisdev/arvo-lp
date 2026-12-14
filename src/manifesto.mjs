import { fronts, steps, founders, questions, instagram, whatsapp, wa, messages } from './content.mjs';

const icon = (direction = 'diagonal') => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${direction === 'down' ? '<path d="M12 4v15m-6-6 6 6 6-6"/>' : '<path d="M5 19 19 5M8 5h11v11"/>'}</svg>`;
const motionIcon = (paused = false) => `<svg class="icon icon-motion" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paused ? '<path d="m9 5 10 7-10 7z"/>' : '<path d="M8 5v14M16 5v14"/>'}</svg>`;
const contact = (text = 'Conversar com a ARVO', href = whatsapp) => `<a class="action" href="${href}" target="_blank" rel="noopener noreferrer">${text}<span aria-hidden="true">${icon()}</span></a>`;

export function renderManifesto() {
  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="theme-color" content="#141a16">
  <meta name="robots" content="index,follow">
  <title>ARVO Advisory | Estúdio de negócios</title>
  <meta name="description" content="A ARVO integra estratégia, crescimento comercial e tecnologia para tirar novas ofertas do papel e organizar negócios que já operam.">
  <link rel="canonical" href="https://arvo-advisory.netlify.app/">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:site_name" content="ARVO">
  <meta property="og:url" content="https://arvo-advisory.netlify.app/">
  <meta property="og:title" content="ARVO Advisory | Estúdio de negócios">
  <meta property="og:description" content="Estratégia para lançar. Estrutura para crescer.">
  <meta property="og:image" content="https://arvo-advisory.netlify.app/assets/brand/social-preview.png?v=2">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="ARVO — Estratégia que ganha forma. Negócios que avançam.">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="ARVO Advisory | Estúdio de negócios">
  <meta name="twitter:description" content="Estratégia para lançar. Estrutura para crescer.">
  <meta name="twitter:image" content="https://arvo-advisory.netlify.app/assets/brand/social-preview.png?v=2">
  <link rel="icon" type="image/png" href="../assets/brand/tree.png">
  <link rel="apple-touch-icon" href="../assets/brand/tree.png">
  <link rel="stylesheet" href="../assets/manifesto.css">
  <script defer src="../assets/manifesto.js"></script>
</head>
<body>
  <a class="skip" href="#conteudo">Pular para o conteúdo</a>
  <div class="reading-progress" aria-hidden="true"></div>
  <header class="site-header">
    <a class="wordmark" href="#conteudo" aria-label="ARVO, voltar ao início">ARVO<span>ADVISORY</span></a>
    <nav aria-label="Navegação principal"><a href="#solucoes">Soluções</a><a href="#processo">Como trabalhamos</a><a href="#fundadores">Fundadores</a></nav>
    <a class="nav-contact" href="${whatsapp}" target="_blank" rel="noopener noreferrer">Conversar com a ARVO <span aria-hidden="true">${icon()}</span></a>
  </header>
  <main id="conteudo">
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-glow" aria-hidden="true"></div>
      <div class="hero-grid wrap">
        <div class="hero-copy">
          <p class="launch-note entrance" data-launch="2027-01-17T00:00:00-03:00"><span class="launch-dot" aria-hidden="true"></span>Lançamento em 17 de janeiro de 2027</p><p class="eyebrow entrance">Estúdio de negócios</p>
          <h1 id="hero-title"><span class="title-line">Estratégia</span><span class="title-line">para lançar.</span><span class="title-line accent">Estrutura</span><span class="title-line accent">para crescer.</span></h1>
          <p class="hero-lead entrance">Estruturamos sua oferta, organizamos suas vendas e construímos a operação digital do seu negócio.</p>
          <div class="hero-actions entrance"><a class="action" href="#solucoes">Conhecer as soluções<span aria-hidden="true">${icon('down')}</span></a><a class="quiet-link" href="${whatsapp}" target="_blank" rel="noopener noreferrer">Conversar com a ARVO <span aria-hidden="true">${icon()}</span></a></div>
        </div>
        <div class="ecosystem" role="img" aria-label="ARVO conecta estratégia, comercial e tecnologia">
          <div class="coordinate-grid" aria-hidden="true"></div>
          <div class="orbit orbit-a" aria-hidden="true"><i></i></div>
          <div class="orbit orbit-b" aria-hidden="true"><i></i></div>
          <div class="orbit orbit-c" aria-hidden="true"><i></i></div>
          <div class="axis axis-x" aria-hidden="true"></div><div class="axis axis-y" aria-hidden="true"></div>
          <div class="core"><img src="../assets/brand/logo.jpeg" width="640" height="640" alt="" fetchpriority="high"></div>
          <div class="node node-strategy"><span class="node-dot" aria-hidden="true"></span><span>Strategy<small>Estratégia e direção</small></span></div>
          <div class="node node-growth"><span class="node-dot" aria-hidden="true"></span><span>Growth<small>Oferta e comercial</small></span></div>
          <div class="node node-labs"><span class="node-dot" aria-hidden="true"></span><span>Labs<small>Tecnologia e execução</small></span></div>
        </div>
      </div>
      <div class="hero-bottom wrap"><span>Para fundadores, criadores e empresas.</span><button class="motion-toggle" type="button" aria-pressed="false">Pausar movimento <span aria-hidden="true">${motionIcon()}</span></button></div>
    </section>
    <div class="ticker" aria-hidden="true"><div class="ticker-track">${Array.from({length:4},()=>'<span>ESTRATÉGIA</span><i></i><span>COMERCIAL</span><i></i><span>TECNOLOGIA</span><i></i>').join('')}</div></div>
    <section class="fronts-section" id="solucoes"><div class="wrap">
      <div class="section-head reveal"><div><p class="eyebrow">Soluções</p><h2>De que seu negócio<br>precisa hoje?</h2></div><p>Comece por uma frente ou combine as entregas que o seu negócio precisa.</p></div>
      <div class="services">${fronts.map((front,index)=>`<article class="service reveal" id="${front.id}"><div class="service-visual visual-${index}" aria-hidden="true">${index===0?'<div class="scan-ring"></div><div class="scan-ring small"></div><span class="scan-dot d1"></span><span class="scan-dot d2"></span><span class="scan-dot d3"></span><div class="scan-sweep"></div>':index===1?'<div class="offer-layer layer-back">Público</div><div class="offer-layer layer-middle">Proposta de valor</div><div class="offer-layer layer-front">Sua oferta<span>Formato · preço · roteiro</span></div>':'<div class="browser-demo"><div class="browser-top"><i></i><i></i><i></i></div><div class="browser-content"><div class="demo-title"></div><div class="demo-text"></div><div class="demo-text short"></div><div class="demo-button"></div><div class="demo-orb"></div></div><span class="demo-cursor"></span></div>'}</div><div class="service-content"><p class="service-front">${front.front}</p><h3>${front.title}</h3><p>${front.summary}</p><ul>${front.items.map(item=>`<li>${item}</li>`).join('')}</ul><a class="service-link" href="${wa(front.message)}" target="_blank" rel="noopener noreferrer">${front.cta}<span aria-hidden="true">${icon()}</span></a></div></article>`).join('')}</div>
      <div class="services-foot"><p class="scope-note">Escopo, prazo e investimento definidos na proposta.</p><a class="service-link other-link" href="${wa(messages.outros)}" target="_blank" rel="noopener noreferrer">Preciso de outro serviço<span aria-hidden="true">${icon()}</span></a></div>
      <div class="sample" id="exemplo">
        <figure class="sample-figure reveal">
          <div class="sample-slide" role="img" aria-label="Página de exemplo de uma apresentação comercial da ARVO">
            <div class="slide-top"><span class="slide-brand">ARVO<small>ADVISORY</small></span><span>Apresentação comercial</span></div>
            <p class="slide-kicker">Oferta · Growth</p>
            <p class="slide-title">Estruturação de oferta</p>
            <div class="slide-cols">
              <div><span>Para quem</span><p>Negócios com uma oferta para lançar ou reposicionar.</p></div>
              <div><span>O que inclui</span><p>Público, pacote, preço e argumentos de venda.</p></div>
              <div><span>Resultado</span><p>Apresentação pronta para a próxima reunião.</p></div>
            </div>
            <div class="slide-foot"><span>Visão. Direção. Execução.</span><span>03 / 08</span></div>
          </div>
          <figcaption>Exemplo demonstrativo · Apresentação comercial</figcaption>
        </figure>
        <div class="sample-copy reveal">
          <p class="eyebrow">Exemplo de entrega</p>
          <h3>Uma apresentação para conduzir a primeira reunião.</h3>
          <dl>
            <div><dt>O que resolve</dt><dd>Reúne em um só material para quem é a oferta, o que ela inclui, quanto custa e por que contratar.</dd></div>
            <div><dt>O que você recebe</dt><dd>Uma apresentação comercial editável, com público, pacote, preço e argumentos de venda.</dd></div>
            <div><dt>Como usar</dt><dd>Apresente na reunião com o cliente, siga a ordem das páginas e envie o arquivo depois para apoiar a decisão.</dd></div>
          </dl>
          <a class="action" href="${wa(fronts.find(f=>f.id==='oferta').message)}" target="_blank" rel="noopener noreferrer">Quero estruturar uma oferta assim<span aria-hidden="true">${icon()}</span></a>
        </div>
      </div>
    </div></section>
    <section class="process-section wrap" id="processo"><div class="process-heading reveal"><p class="eyebrow">Como trabalhamos</p><h2>Da primeira conversa<br><span class="muted">à entrega.</span></h2></div><div class="process-steps">${steps.map((step,index)=>`<article class="process-step reveal"><div class="step-track" aria-hidden="true"><span></span></div><p class="step-label">${step.label}</p><h3>${step.title}</h3><p>${step.text}</p></article>`).join('')}</div><div class="responsibility reveal"><span>Construímos com você.</span><p>Você participa das validações e aprova as decisões sobre a marca. A ARVO executa as entregas previstas na proposta.</p></div></section>
    <section class="statement-section founders-section" id="fundadores"><div class="wrap"><p class="eyebrow reveal">Fundadores</p><h2 class="reveal">Quem responde<br><span>pelo trabalho.</span></h2><div class="statement-line" aria-hidden="true"><i></i></div><div class="founders">${founders.map(f=>`<article class="founder reveal"><div class="founder-id"><h3>${f.name}</h3><p class="founder-front">${f.front} · Fundador</p></div><p class="founder-bio">${f.bio}</p></article>`).join('')}</div><a class="quiet-link team-link reveal" href="${wa(messages.outros)}" target="_blank" rel="noopener noreferrer">Conversar com a equipe <span aria-hidden="true">${icon()}</span></a></div></section>
    <section class="faq-section wrap"><div class="reveal"><p class="eyebrow">Dúvidas antes de contratar</p><h2>Vamos esclarecer.</h2></div><div class="faq-list reveal">${questions.map(([q,a])=>`<details><summary>${q}<span aria-hidden="true">+</span></summary><p>${a}</p></details>`).join('')}</div></section>
    <section class="contact-section" id="contato"><div class="contact-orbit" aria-hidden="true"></div><div class="wrap"><p class="eyebrow reveal">Seu próximo passo</p><h2 class="reveal">O que você precisa<br><span>ter pronto no seu negócio?</span></h2><p class="reveal">Conte em que fase você está e o que pretende lançar ou melhorar.<br>A equipe indica o próximo passo.</p><div class="reveal">${contact('Conversar pelo WhatsApp')}</div></div></section>
  </main>
  <footer class="wrap"><a class="wordmark" href="#conteudo">ARVO<span>ADVISORY</span></a><p>Visão. Direção. Execução.</p><div class="footer-links"><a href="${whatsapp}" target="_blank" rel="noopener noreferrer">WhatsApp <span class="footer-icon">${icon()}</span></a><a href="${instagram}" target="_blank" rel="noopener noreferrer">@arvo.advisory <span class="footer-icon">${icon()}</span></a></div></footer>
</body></html>`;
}
