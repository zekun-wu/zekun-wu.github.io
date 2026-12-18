---
permalink: /
layout: default
author_profile: false
redirect_from:
  - /about/
  - /about.html
---

<div class="sw">

{% include sw-masthead.html active="about" section="Research" meta="Human–AI Interaction · AI Agents · Attention" %}

  <!-- 01 Research -->
  <section id="top" class="sw-grid sw-sec sw-hero">
    <p class="sw-label sw-red sw-sec-label">01 — Research</p>
    <h1>Human–AI Interaction.</h1>
    <p class="sw-deck">Keeping people in control of the AI they depend on.</p>
    <p class="sw-hero-lede">I approach this from two sides: the agent’s, by making what it is about to do visible and steerable; and the person’s, by sensing where their attention goes and when their reliance drifts.</p>
    <aside class="sw-fork" aria-label="Two research threads">
      <p class="sw-fork-head"><i class="sw-fork-root" aria-hidden="true"></i><span class="sw-label sw-mute">Two threads</span></p>
      <ol class="sw-fork-list">
        <li class="sw-fork-item">
          <i class="sw-fork-branch" aria-hidden="true"></i>
          <span class="sw-fork-idx">A</span>
          <span class="sw-fork-txt"><strong>Overseeing AI agents</strong><small>Preview · review · steer</small></span>
        </li>
        <li class="sw-fork-item">
          <i class="sw-fork-branch" aria-hidden="true"></i>
          <span class="sw-fork-idx">B</span>
          <span class="sw-fork-txt"><strong>Sensing attention and reliance</strong><small>Gaze · behavior · timing</small></span>
        </li>
      </ol>
    </aside>
  </section>

  <!-- 02 About -->
  <section id="about" class="sw-grid sw-sec">
    <p class="sw-label sw-sec-label">02 — About</p>
    <div class="sw-about-photo">
      <img src="/images/Zekun%20Wu.jpg" alt="Portrait of Zekun Wu" class="sw-portrait">
      <p class="sw-portrait-cap">Saarbrücken, Germany</p>
    </div>
    <div class="sw-bio">
      <p>I'm a Ph.D. student at the <a href="https://cix.cs.uni-saarland.de/" class="sw-u">Computational Interaction Lab</a>, Saarland University, Germany, where my research centers on <strong>human–AI interaction</strong>.</p>
      <p class="sw-bio-note">I also have prior research experience in human reliability analysis and data visualization.</p>
    </div>
  </section>

  <!-- 03 News -->
  <section id="news" class="sw-grid sw-sec">
    <p class="sw-label sw-sec-label">03 — News</p>
    <ul class="sw-news sw-sec-main">
      <li><span class="sw-news-date">2026 · 12</span><span>Our paper <a href="https://arxiv.org/abs/2609.13136" class="sw-u">From Review to Reuse</a> was accepted at CHI 2027.</span></li>
      <li><span class="sw-news-date">2026 · 04</span><span>Built and launched GazeTrac, a real-time system combining eye tracking with application-level attention analytics. <a href="https://gazetrac.com/" class="sw-u">gazetrac.com</a></span></li>
      <li><span class="sw-news-date">2026 · 01</span><span>Master's student Ole, whom I advised, successfully defended his thesis.</span></li>
      <li><span class="sw-news-date">2025 · 09</span><span>One paper accepted at IEEE Transactions on Human-Machine Systems.</span></li>
      <li><span class="sw-news-date">2025 · 03</span><span>Our paper was accepted at ETRA 2025.</span></li>
    </ul>
  </section>

  <!-- 04 Service -->
  <section id="service" class="sw-grid sw-sec">
    <p class="sw-label sw-sec-label">04 — Service</p>
    <div class="sw-service-a">
      <p class="sw-label sw-mute">Conference reviewer</p>
      <p class="sw-service-body">ACM ICMI 2024 · ETRA 2025 · CHI 2026 · ETRA 2026 · ETRA 2027</p>
    </div>
    <div class="sw-service-b">
      <p class="sw-label sw-mute">Journal reviewer</p>
      <p class="sw-service-body">IEEE MultiMedia</p>
    </div>
  </section>

  <!-- 05 Contact -->
  <section id="contact" class="sw-grid sw-sec sw-sec--end">
    <p class="sw-label sw-sec-label">05 — Contact</p>
    <ul class="sw-contact-list">
      <li><a href="mailto:wu_zekun@outlook.com" class="sw-u1">wu_zekun@outlook.com</a></li>
      <li><a href="https://scholar.google.com/citations?user=VTpw1JwAAAAJ&hl=en" class="sw-u1">Google Scholar</a></li>
      <li><a href="https://github.com/zekun-wu" class="sw-u1">GitHub</a></li>
      <li><a href="https://orcid.org/0000-0002-5233-2352" class="sw-u1">ORCID</a></li>
      <li><a href="https://www.linkedin.com/in/wuzekun" class="sw-u1">LinkedIn</a></li>
    </ul>
  </section>

{% include sw-footer.html %}

<script>
(function () {
  var hero = document.querySelector('.sw-hero');
  if (!hero) return;
  function grow() { hero.classList.add('is-grown'); }
  if (!window.matchMedia('(hover: hover)').matches) { grow(); return; }
  hero.addEventListener('mouseenter', grow, { once: true });
  hero.addEventListener('focusin', grow, { once: true });
  window.setTimeout(grow, 4000);
})();
</script>

</div>
