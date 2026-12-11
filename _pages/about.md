---
layout: default
title: Inicio
permalink: /
description: Portafolio de Roger Mesén Delgado sobre ciencia de datos geoespaciales, Smart Farming e investigación aplicada.
portfolio_wide: true
---

<div class="portfolio">
  <div class="portfolio-hero">
    <section class="portfolio-intro" aria-labelledby="portfolio-name">
      <p class="portfolio-kicker">Ciencia de datos geoespaciales · Costa Rica</p>
      <h1 id="portfolio-name">Roger Mesén<br>Delgado<span>.</span></h1>
      <p class="portfolio-lead">Combino datos de campo, drones y satélites para resolver preguntas sobre agricultura y territorio.</p>
      <div class="portfolio-identity">
        <img src="{{ '/assets/img/prof_pic.jpg' | relative_url }}" alt="Roger Mesén Delgado" width="54" height="54">
        <p>Smart Farming en Fresh Del Monte<br><span>Buenos Aires, Puntarenas</span></p>
      </div>
      <div class="portfolio-actions">
        <a class="portfolio-button" href="#catalogo">Explorar proyectos <span aria-hidden="true">↓</span></a>
        <a class="portfolio-text-link" href="{{ '/cv/' | relative_url }}">Ver CV <span aria-hidden="true">↗︎</span></a>
      </div>
    </section>

    <section class="portfolio-feature" aria-labelledby="alto-del-cardal">
      <div class="portfolio-feature-copy">
        <p class="portfolio-kicker">Investigación destacada</p>
        <h2 id="alto-del-cardal">Alto del Cardal y la ruta precolombina del Irazú</h2>
        <p>Contrastamos el trazado de un sendero precolombino entre las laderas del Irazú y el Caribe costarricense con documentos históricos, trabajo de campo y un modelo SIG de camino de menor costo.</p>
        <p class="portfolio-feature-credit">Con Carolina Cavallini Morales<br><em>Revista de Arqueología Americana</em> · 2026</p>
        <a class="portfolio-text-link" href="https://doi.org/10.35424/rearam.i44.2396">Leer el artículo <span aria-hidden="true">↗︎</span></a>
      </div>
      <img class="portfolio-cover" src="{{ '/assets/img/publication_preview/alto-del-cardal-rearam-44.webp' | relative_url }}"
        alt="Portada de la Revista de Arqueología Americana, número 44, 2026" width="440" height="652">
    </section>

  </div>

  <nav class="portfolio-routes" aria-label="Áreas del portafolio">
    <a href="{{ '/projects/#smart-farming' | relative_url }}">
      <strong>Smart Farming</strong>
      <span>Agricultura de precisión y análisis de datos</span>
      <span class="portfolio-route-arrow" aria-hidden="true">↗︎</span>
    </a>
    <a href="{{ '/publications/' | relative_url }}">
      <strong>Investigación</strong>
      <span>Publicaciones y trabajos en desarrollo</span>
      <span class="portfolio-route-arrow" aria-hidden="true">↗︎</span>
    </a>
    <a href="{{ '/projects/#proyectos-personales' | relative_url }}">
      <strong>Proyectos personales</strong>
      <span>Experimentos, código y cartografía</span>
      <span class="portfolio-route-arrow" aria-hidden="true">↗︎</span>
    </a>
  </nav>

{% include portfolio-directory.liquid %}

  <section class="portfolio-bio" aria-labelledby="portfolio-bio">
    <h2 id="portfolio-bio">Sobre mí</h2>
    <div>
      <p>Desde 2019 trabajo en Smart Farming en Fresh Del Monte. Antes fui especialista SIG en Geotecnologías S.A. (Esri Costa Rica). Mi formación en Antropología y mi trabajo de posgrado en Geografía y Gerencia de Proyectos orientan mi investigación sobre el cultivo de piña y la adopción de tecnologías digitales en la agroindustria.</p>
      <div class="portfolio-actions">
        <a class="portfolio-text-link" href="{{ '/blog/' | relative_url }}">Notas y artículos <span aria-hidden="true">↗︎</span></a>
        <a class="portfolio-text-link" href="{{ '/news/' | relative_url }}">Novedades <span aria-hidden="true">↗︎</span></a>
        <a class="portfolio-text-link" href="{{ '/people/' | relative_url }}">Contacto <span aria-hidden="true">↗︎</span></a>
      </div>
    </div>
  </section>
</div>
