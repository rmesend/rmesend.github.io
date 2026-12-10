---
layout: page
title: Proyectos
permalink: /projects/
description: Proyectos personales, agricultura de precisión, investigación aplicada y código público.
nav: true
nav_order: 1
display_categories: [Proyectos personales, Smart Farming, Investigación, Código y referencias]
---

<div class="projects">
  {% for category in page.display_categories %}
    {% assign projects = site.projects | where: 'category', category | sort: 'importance' %}
    <section class="mb-4" aria-labelledby="{{ category | slugify }}">
      <h2 id="{{ category | slugify }}" class="category">{{ category }}</h2>
      <div class="row row-cols-1 row-cols-md-2">
        {% for project in projects %}
          {% include projects.liquid %}
        {% endfor %}
      </div>
    </section>
  {% endfor %}
</div>

<small>Estados revisados en diciembre de 2026.</small>
