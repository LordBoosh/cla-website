---
title: Research projects
summary: "Fishermen-led science on lobster quality, movement, gear and whales."
---

We support science that helps keep the fishery sustainable and our lobster's value high. We look at how human pressures and climate change affect our coastal waters, and how they affect lobster quality, movement and larval settlement.

We work with lobster buyers, industry, universities and government to collect and analyze data, with the long-term goal of building large regional data sets.

{% assign projects = site.pages | where: "project", "current" | sort: "order" %}
<ul class="card-list project-cards">
{% for p in projects %}
  <li><a class="card" href="{{ p.url | relative_url }}">{{ p.title }}<span>{{ p.summary }}</span></a></li>
{% endfor %}
</ul>

## Past projects

{% assign past = site.pages | where: "project", "past" | sort: "order" %}
<ul class="card-list project-cards">
{% for p in past %}
  <li><a class="card" href="{{ p.url | relative_url }}">{{ p.title }}<span>{{ p.summary }}</span></a></li>
{% endfor %}
</ul>

Want to work with us on a project? See [Partner with us]({{ '/research/partner-with-us/' | relative_url }}).
