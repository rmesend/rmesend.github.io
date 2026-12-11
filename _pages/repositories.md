---
layout: page
title: Repositorios
permalink: /repositories/
description: Código de investigación, cuadernos de análisis y referencias técnicas.
nav: true
nav_order: 4
---

{% for group in site.data.repositories.groups %}
## {{ group.title }}

<ul class="editorial-list">
  {% for repo in group.repos %}
    <li>
      <a href="https://github.com/{{ repo.name }}">{{ repo.title | escape }}</a>
      <p>{{ repo.description | escape }}</p>
    </li>
  {% endfor %}
</ul>
{% endfor %}

[Ver todos los repositorios públicos](https://github.com/rmesend?tab=repositories)
