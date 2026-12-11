---
layout: page
permalink: /blog/
title: Blog
description: Notas de trabajo, materiales de estudio y artículos.
nav: true
nav_order: 3
---

## Notas en este sitio

<ul class="editorial-list">
  {% for post in site.posts %}
    <li>
      <a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a>
      <time datetime="{{ post.date | date: '%Y-%m-%d' }}">{{ post.date | date: '%d/%m/%Y' }}</time>
    </li>
  {% endfor %}
</ul>

## Artículos en otros medios

- [Notas de agricultura, ciencia de datos y tecnología en Medium](https://medium.com/@rmesend).
- [Sobre el amor.exe · Delfino.cr](https://delfino.cr/2020/12/sobre-el-amor-exe).
- [Sociedad++ App para autodisciplina · Semanario Universidad](https://semanariouniversidad.com/opinion/sociedad-app-para-la-autodisciplina/).
- [Formas de homo sacer en Costa Rica · Semanario Universidad](https://semanariouniversidad.com/opinion/formas-de-homo-sacer-en-costa-rica-el-extranjero/).
- [¿Futuros protagonistas de Mad Max? · Semanario Universidad](https://semanariouniversidad.com/opinion/futuros-protagonista-de-mad-max/).

## Menciones

- [Caso de estudio de Esri y Credly](https://learn.credly.com/case-study/heres-how-esri-saw-huge-success-with-their-digital-credentialing-program).
- [Costa Rican AeroPress National Round 2024](https://aeroprecipe.com/recipes/2024-costa-rican-aeropress-national-round).

[Notas de lectura]({{ '/books/' | relative_url }})
