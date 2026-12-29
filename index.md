---
layout: page
title: ""
description: ""
seo_title: "Abd'gafar Tunde Tiamiyu | Computational and Applied Mathematics"
seo_description: "A.T. Tiamiyu’s research and software in inverse problems, regularization, numerical analysis, mathematical optimization and scientific machine learning."
---

<div class="homepage-editorial">
  <header class="home-hero">
    <div class="home-portrait-wrap">
      <img src="{{ '/assets/images/profile_pic.jpeg' | relative_url }}" alt="Portrait of Abd'gafar Tunde Tiamiyu" class="home-portrait" width="995" height="1280" fetchpriority="high">
    </div>

    <div class="home-identity">
      <h1 id="profile-heading">Abd'gafar Tunde Tiamiyu</h1>
      <p class="home-position">Postdoctoral Researcher, School of Mathematics<br><a href="https://www.jlu.edu.cn/" target="_blank" rel="noopener">Jilin University</a>, Changchun, China</p>
    </div>

    <div class="home-hero-copy">
      <p class="home-lede" id="focus-heading">I am a computational and applied mathematician working on inverse problems, regularization theory, numerical analysis, mathematical optimization and scientific machine learning.</p>
      <p class="home-summary">I develop and analyse numerical methods for simulating physical systems and recovering unknown quantities from measurements, with applications in imaging, fluid dynamics and geophysics.</p>

      <div class="home-actions">
        <a class="home-primary-action" href="{{ '/research/' | relative_url }}">View research <span aria-hidden="true">→</span></a>
        <a class="home-text-action" href="{{ '/CV.pdf' | relative_url }}">Curriculum vitae</a>
      </div>

      <nav class="home-profile-links" aria-label="Professional profiles">
        <a href="mailto:abdgafartunde@yahoo.com">Email</a>
        <a href="https://scholar.google.com/citations?user=oZ3egAIAAAAJ&amp;hl=en" target="_blank" rel="noopener">Google Scholar</a>
        <a href="https://github.com/abdgafartunde" target="_blank" rel="noopener">GitHub</a>
      </nav>
    </div>
  </header>

  <nav class="home-page-nav" aria-label="Homepage sections">
    <span>Explore</span>
    <a href="#work-heading">Selected work</a>
    <a href="#writing-heading">Recent writing</a>
    <a href="#updates-heading">Updates</a>
  </nav>

  <section class="home-editorial-section" aria-labelledby="work-heading">
    <div class="home-section-content">
      <h2 id="work-heading">Selected work</h2>
      <div class="home-research-feature">
        <h3>Reconstructing conductivity from boundary measurements</h3>
        <p>How much detail can we recover from measurements taken on the surface? In this electrical impedance tomography example from <strong>eitkit</strong>, total variation preserves sharper boundaries than Tikhonov regularization.</p>
        <figure class="research-visual">
          <div class="research-visual-panels">
            <svg viewBox="0 60 800 690" role="img" aria-labelledby="eit-known-title eit-known-desc">
              <title id="eit-known-title">Known conductivity</title>
              <desc id="eit-known-desc">A simulated circular object contains one more conductive inclusion at the upper right and one less conductive inclusion at the lower left. Sixteen electrodes surround its boundary.</desc>
              <image href="{{ '/assets/images/eitkit-reconstructions.png' | relative_url }}" width="2400" height="750"/>
            </svg>
            <svg viewBox="800 60 800 690" role="img" aria-labelledby="eit-tikhonov-title eit-tikhonov-desc">
              <title id="eit-tikhonov-title">Tikhonov reconstruction</title>
              <desc id="eit-tikhonov-desc">The Tikhonov reconstruction locates the two inclusions but smooths their boundaries.</desc>
              <image href="{{ '/assets/images/eitkit-reconstructions.png' | relative_url }}" width="2400" height="750"/>
            </svg>
            <svg viewBox="1600 60 800 690" role="img" aria-labelledby="eit-tv-title eit-tv-desc">
              <title id="eit-tv-title">Total-variation reconstruction</title>
              <desc id="eit-tv-desc">The total-variation reconstruction, computed with ADMM, retains sharper boundaries in this example.</desc>
              <image href="{{ '/assets/images/eitkit-reconstructions.png' | relative_url }}" width="2400" height="750"/>
            </svg>
          </div>
          <figcaption>Known conductivity, Tikhonov and total variation, in order. Synthetic data from 16 electrodes with a 45 dB signal-to-noise ratio, simulated on the reconstruction mesh. <a href="{{ '/assets/images/eitkit-reconstructions.png' | relative_url }}">View the full figure</a>.</figcaption>
        </figure>
        <a class="home-inline-link" href="https://github.com/abdgafartunde/eit-reconstruction-toolkit/blob/442d581/scripts/reconstruct_and_plot.py" target="_blank" rel="noopener">Explore the eitkit example <span aria-hidden="true">↗</span></a>
      </div>
      <div class="home-work-list">
        <article class="home-work-item">
          <p class="home-work-meta work-software">Open-source software · 2026</p>
          <h3><a href="{{ '/research/seismic-inversion-ml/' | relative_url }}">FWIKit</a></h3>
          <p>FWIKit compares classical, learned and hybrid methods for reconstructing subsurface wave speeds from seismic recordings.</p>
          <a class="home-work-link" href="https://doi.org/10.5281/zenodo.25182105" target="_blank" rel="noopener">Software record on Zenodo <span aria-hidden="true">↗</span></a>
        </article>
        <article class="home-work-item">
          <p class="home-work-meta work-paper">Journal article · January 2027 issue</p>
          <h3><a href="https://doi.org/10.1016/j.enganabound.2026.107199" target="_blank" rel="noopener">Robust implicit surface reconstruction from complex point clouds</a></h3>
          <p>A modified Allen&ndash;Cahn approach to surface reconstruction and shape transformation, published in <em>Engineering Analysis with Boundary Elements</em>.</p>
          <a class="home-work-link" href="{{ '/research/' | relative_url }}#publications">Selected publications <span aria-hidden="true">→</span></a>
        </article>
      </div>
    </div>
  </section>

  {% assign recent_posts = site.posts | sort: 'date' | reverse %}
  {% if recent_posts.size > 0 %}
  <section class="home-editorial-section" aria-labelledby="writing-heading">
    <div class="home-section-content">
      <h2 id="writing-heading">Recent writing</h2>
      <div class="home-writing-list">
        {% for post in recent_posts limit:2 %}
        <article>
          <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%d %B %Y" }}</time>
          <h3><a href="{{ post.url | relative_url }}">{{ post.title }}</a></h3>
          <p>{{ post.description }}</p>
        </article>
        {% endfor %}
      </div>
      <a class="home-inline-link" href="{{ '/blog/' | relative_url }}">All writing <span aria-hidden="true">→</span></a>
    </div>
  </section>
  {% endif %}

  <section class="home-editorial-section" aria-labelledby="updates-heading">
    <div class="home-section-content">
      <h2 id="updates-heading">Updates</h2>
      <div class="home-update-list">
        {% for update in site.data.activity limit:3 %}
        <article>
          <time datetime="{{ update.date }}">{{ update.label }}</time>
          <p>{{ update.text }}</p>
        </article>
        {% endfor %}
      </div>
      {% if site.data.activity.size > 3 %}
      <details class="home-update-archive">
        <summary>Earlier updates</summary>
        <div class="home-update-list">
          {% for update in site.data.activity offset:3 %}
          <article>
            <time datetime="{{ update.date }}">{{ update.label }}</time>
            <p>{{ update.text }}</p>
          </article>
          {% endfor %}
        </div>
      </details>
      {% endif %}
    </div>
  </section>

</div>
