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

{% for repo in group.repos %}
- [{{ repo.title }}](https://github.com/{{ repo.name }}) — {{ repo.description }}
{% endfor %}
{% endfor %}

[Ver todos los repositorios públicos](https://github.com/rmesend?tab=repositories)
