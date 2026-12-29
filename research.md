---
layout: page
page_class: research-page
title: "Research"
redirect_from:
  - /services/
  - /services/students/
  - /services/organizations/
  - /services/book-a-call/
eyebrow: "Computational and applied mathematics"
description: "I develop and analyse numerical methods for partial differential equations, inverse problems and optimization."
seo_description: "Research by A.T. Tiamiyu on inverse problems, regularization, numerical analysis, mathematical optimization and scientific machine learning."
---

<div class="research-editorial">
  <nav class="research-page-nav" aria-label="Research page sections">
    <span>On this page</span>
    <a href="#programme">Research areas</a>
    <a href="#publications">Publications</a>
    <a href="#projects">Software</a>
    <a href="#talks">Talks and events</a>
    <a href="#collaborate">Collaborate</a>
  </nav>

  <section class="editorial-section" id="programme" aria-labelledby="programme-heading">
    <div class="editorial-label"><p>Overview</p></div>
    <div class="editorial-content">
      <h2 id="programme-heading">Research areas</h2>
      <div class="research-introduction">
        <p>How accurately can a computer simulate a physical process? When we have measurements of that process, what can we infer about its causes? These questions connect my work on numerical simulation and inverse problems.</p>
      </div>

      <div class="research-theme-list">
        <article>
          <span class="research-theme-number" aria-hidden="true">01</span>
          <div>
            <h3>Inverse problems and regularization</h3>
            <p>I study how to recover physical properties from noisy or incomplete measurements. In my doctoral work on electrical impedance tomography, I used regularization to reconstruct conductivity from partial boundary data. The <a href="#eitkit">eitkit software</a> illustrates how the choice of regularization affects the reconstruction.</p>
          </div>
        </article>

        <article>
          <span class="research-theme-number" aria-hidden="true">02</span>
          <div>
            <h3>Numerical analysis and scientific computing</h3>
            <p>I study how the choice of spatial mesh and time step affects the accuracy and stability of numerical solutions to differential equations. An example is my work on <a href="#porous-media">fluid flow through porous media</a>, which combines finite elements with time integration.</p>
          </div>
        </article>

        <article>
          <span class="research-theme-number" aria-hidden="true">03</span>
          <div>
            <h3>Mathematical optimization</h3>
            <p>I develop iterative methods for constrained optimization and nonlinear equations. I am interested in when these methods converge and how much computation each step requires. My work on <a href="#spectral-gradient">spectral conjugate gradient methods</a> includes applications to image restoration.</p>
          </div>
        </article>

        <article>
          <span class="research-theme-number" aria-hidden="true">04</span>
          <div>
            <h3>Scientific machine learning</h3>
            <p>I study how to combine neural networks with mathematical models and numerical solvers. Examples include <a href="#delay-equations">physics-informed neural networks for delay differential equations</a> and the comparison of classical, learned and hybrid methods for seismic inversion in <a href="{{ '/research/seismic-inversion-ml/' | relative_url }}">FWIKit</a>.</p>
          </div>
        </article>
      </div>
    </div>
  </section>

  <section class="editorial-section" id="publications" aria-labelledby="publications-heading">
    <div class="editorial-label"><p>Publications</p></div>
    <div class="editorial-content">
      <h2 id="publications-heading">Selected publications</h2>
      <p class="research-section-intro">Five journal articles spanning surface reconstruction, optimization, scientific machine learning and numerical simulation. See the complete publication list on <a href="https://scholar.google.com/citations?user=oZ3egAIAAAAJ&amp;hl=en" target="_blank" rel="noopener">Google Scholar</a>.</p>

      <div class="research-publication-list">

        {% for paper in site.data.publications %}
        {% include publication.html %}
        {% endfor %}
      </div>
    </div>
  </section>

  <section class="editorial-section" id="projects" aria-labelledby="projects-heading">
    <div class="editorial-label"><p>Software</p></div>
    <div class="editorial-content">
      <h2 id="projects-heading">Open research software</h2>
      <p class="research-section-intro">Implementations and computational experiments connected to my research programme. Development history and current releases are available on <a href="https://github.com/abdgafartunde" target="_blank" rel="noopener">GitHub</a>.</p>

      <div class="research-project-list">
        <article id="eitkit">
          <a class="software-result" href="{{ '/assets/images/eitkit-reconstructions.png' | relative_url }}">
            <img src="{{ '/assets/images/eitkit-reconstructions.png' | relative_url }}" width="2400" height="750" loading="lazy" alt="Known conductivity and reconstructions using Tikhonov and total variation regularization">
            <span>View figure <span aria-hidden="true">↗</span></span>
          </a>
          <p class="research-project-meta">Reconstruction toolkit</p>
          <h3><a href="https://github.com/abdgafartunde/eit-reconstruction-toolkit" target="_blank" rel="noopener">eitkit: EIT Reconstruction Toolkit</a></h3>
          <p>Reconstructs conductivity from boundary measurements using Tikhonov or total variation regularization. Includes adjoint-based Jacobians and an L-curve parameter selection tool.</p>
          <div class="research-project-links">
            <a href="https://github.com/abdgafartunde/eit-reconstruction-toolkit" target="_blank" rel="noopener">GitHub <span aria-hidden="true">↗</span></a>
            <a href="https://doi.org/10.5281/zenodo.21037312" target="_blank" rel="noopener">Zenodo <span aria-hidden="true">↗</span></a>
          </div>
        </article>
        <article>
          <a class="software-result" href="{{ '/assets/images/software/medimg-mri.png' | relative_url }}">
            <img src="{{ '/assets/images/software/medimg-mri.png' | relative_url }}" width="2685" height="654" loading="lazy" alt="MRI reconstructions of a synthetic phantom from undersampled data">
            <span>View figure <span aria-hidden="true">↗</span></span>
          </a>
          <p class="research-project-meta">Computational imaging</p>
          <h3><a href="https://github.com/abdgafartunde/medical-imaging" target="_blank" rel="noopener">medimg: Compressed Sensing for MRI and CT</a></h3>
          <p>Compressed sensing and sparse recovery algorithms for accelerated MRI and sparse-view CT reconstruction.</p>
          <div class="research-project-links">
            <a href="https://github.com/abdgafartunde/medical-imaging" target="_blank" rel="noopener">GitHub <span aria-hidden="true">↗</span></a>
            <a href="https://doi.org/10.5281/zenodo.21321199" target="_blank" rel="noopener">Zenodo <span aria-hidden="true">↗</span></a>
          </div>
        </article>
        <article>
          <a class="software-result" href="{{ '/assets/images/software/imrestore-deblurring.png' | relative_url }}">
            <img src="{{ '/assets/images/software/imrestore-deblurring.png' | relative_url }}" width="1350" height="450" loading="lazy" alt="Original, blurred and restored Shepp–Logan phantom">
            <span>View figure <span aria-hidden="true">↗</span></span>
          </a>
          <p class="research-project-meta">Optimization for imaging</p>
          <h3><a href="https://github.com/abdgafartunde/image-restoration-toolkit" target="_blank" rel="noopener">imrestore: Image Restoration Toolkit</a></h3>
          <p>Denoises and deblurs images using total variation regularization. Compares adaptive gradient, quasi-Newton and primal–dual methods.</p>
          <div class="research-project-links">
            <a href="https://github.com/abdgafartunde/image-restoration-toolkit" target="_blank" rel="noopener">GitHub <span aria-hidden="true">↗</span></a>
            <a href="https://doi.org/10.5281/zenodo.23363421" target="_blank" rel="noopener">Zenodo <span aria-hidden="true">↗</span></a>
          </div>
        </article>
        <article>
          <a class="software-result" href="{{ '/assets/images/software/ertkit-sounding.png' | relative_url }}">
            <img src="{{ '/assets/images/software/ertkit-sounding.png' | relative_url }}" width="880" height="664" loading="lazy" alt="Synthetic electrical sounding data and the fitted three-layer response">
            <span>View figure <span aria-hidden="true">↗</span></span>
          </a>
          <p class="research-project-meta">Geophysical inversion</p>
          <h3><a href="https://github.com/abdgafartunde/ertkit" target="_blank" rel="noopener">ertkit: Resistivity Imaging for Groundwater</a></h3>
          <p>Inverts vertical electrical sounding data for groundwater exploration and reports the depth of investigation and uncertainty for each model.</p>
          <div class="research-project-links">
            <a href="https://github.com/abdgafartunde/ertkit" target="_blank" rel="noopener">GitHub <span aria-hidden="true">↗</span></a>
            <a href="https://abdgafartunde.github.io/ertkit/" target="_blank" rel="noopener">Documentation <span aria-hidden="true">↗</span></a>
            <a href="https://doi.org/10.5281/zenodo.23385097" target="_blank" rel="noopener">Zenodo <span aria-hidden="true">↗</span></a>
          </div>
        </article>
        <article>
          <a class="software-result" href="{{ '/assets/images/seismic-inversion-ml-transfer.png' | relative_url }}">
            <img src="{{ '/assets/images/seismic-inversion-ml-transfer.png' | relative_url }}" width="1995" height="1102" loading="lazy" alt="Seismic velocity reconstructions in a synthetic transfer experiment">
            <span>View figure <span aria-hidden="true">↗</span></span>
          </a>
          <p class="research-project-meta">Computational geophysics</p>
          <h3><a href="{{ '/research/seismic-inversion-ml/' | relative_url }}">FWIKit</a></h3>
          <p>Recovering subsurface wave speeds from seismic recordings using classical full-waveform inversion, neural networks and hybrid refinement.</p>
          <div class="research-project-links">
            <a href="https://github.com/abdgafartunde/fwikit/releases/tag/v0.2.0" target="_blank" rel="noopener">GitHub release <span aria-hidden="true">↗</span></a>
            <a href="https://doi.org/10.5281/zenodo.25182105" target="_blank" rel="noopener">Zenodo <span aria-hidden="true">↗</span></a>
          </div>
        </article>
      </div>
    </div>
  </section>

  <section class="editorial-section" id="talks" aria-labelledby="talks-heading">
    <div class="editorial-label"><p>Academic events</p></div>
    <div class="editorial-content">
      <h2 id="talks-heading">Selected talks and academic events</h2>
      <div class="research-talk-list">
        <article>
          <p class="research-talk-meta">Guest speaker · August 2025</p>
          <h3>Harnessing AI for Innovative and Ethical Use in Academia</h3>
          <p>ANSHK Research Forum 2025</p>
        </article>
        <article>
          <p class="research-talk-meta">Attendee · 7–11 July 2025</p>
          <h3><a href="https://www.hksiam.org.hk/post/the-third-hksiam-biennial-conference-2025">The Third HKSIAM Biennial Conference</a></h3>
          <p>The Chinese University of Hong Kong. I co-organized the Student Chapter Minisymposium.</p>
        </article>
        <article>
          <p class="research-talk-meta">Speaker · July 2025</p>
          <h3>Harnessing AI for Innovative Teaching and Ethical Research in Academia</h3>
          <p>Academic Discourse with MLA, Nigeria</p>
        </article>
        <article>
          <p class="research-talk-meta">Workshop co-organizer · 2024</p>
          <h3>SIAM Student Chapter Workshop</h3>
          <p>The Chinese University of Hong Kong</p>
        </article>
        <article>
          <p class="research-talk-meta">Attendee · 25–26 March 2023</p>
          <h3><a href="https://easipia.github.io/website/indexccb7.html">The Sixth Young Scholar Symposium</a></h3>
          <p>East Asia Section of Inverse Problems International Association, hosted by the Department of Mathematics at The Chinese University of Hong Kong.</p>
        </article>
        <article>
          <p class="research-talk-meta">Attendee · 29 November 2022</p>
          <h3><a href="https://ias.hkust.edu.hk/events/hong-kong-workshop-on-inverse-problems-and-imaging">Hong Kong Workshop on Inverse Problems and Imaging</a></h3>
          <p>Jockey Club Institute for Advanced Study, Hong Kong University of Science and Technology.</p>
        </article>
      </div>
    </div>
  </section>

  <section class="editorial-section research-collaboration" id="collaborate" aria-labelledby="collaborate-heading">
    <div class="editorial-label"><p>Collaborate</p></div>
    <div class="editorial-content">
      <h2 id="collaborate-heading">Research and technical collaboration</h2>
      <p>I welcome collaborations on inverse problems, numerical analysis, mathematical optimization and scientific machine learning. If you have a model, measurement problem or numerical method you would like to discuss, please get in touch.</p>
      <div class="research-contact-links">
        <a href="mailto:abdgafartunde@yahoo.com">abdgafartunde@yahoo.com <span aria-hidden="true">→</span></a>
        <a href="mailto:tiamiyuabdgafar@jlu.edu.cn">tiamiyuabdgafar@jlu.edu.cn</a>
      </div>
    </div>
  </section>
</div>
