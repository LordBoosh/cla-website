---
layout: default
title: Home
hero_image: /assets/images/home-fisherman.jpg
hero_alt: "A fisherman in a yellow rain jacket looks out over the ocean from the deck of a lobster boat."
hero_credit: "Photo © Southwest Lobster Science Society"
description: "The Coldwater Lobster Association represents lobster fishermen in LFA 34 and LFA 35 in southwest Nova Scotia: membership, safety, research and news."
---

<section class="hero">
  <h1>Fishermen working together for a better future</h1>
  <p class="lead">The Coldwater Lobster Association has represented lobster fishermen in southwest Nova Scotia since 2014. We work for a safe, sustainable and prosperous fishery in LFA 34 and LFA 35.</p>
  <a class="button" href="{{ '/membership/join-or-renew/' | relative_url }}">Join or renew</a>
</section>

<ul class="paths">
  <li class="path">
    <h2>Fishing in LFA 34 or 35?</h2>
    <p>One membership, {{ site.data.membership.dues }} a year.</p>
    <ul>
      <li><a href="{{ '/membership/why-join/' | relative_url }}">Why join</a></li>
      <li><a href="{{ '/membership/join-or-renew/' | relative_url }}">Join or renew</a></li>
    </ul>
  </li>
  <li class="path">
    <h2>Already a member?</h2>
    <ul>
      <li><a href="{{ '/membership/member-services/' | relative_url }}">Tags and logbooks</a></li>
      <li><a href="{{ '/safety/courses/' | relative_url }}">Safety courses</a></li>
      <li><a href="{{ '/news/' | relative_url }}">Latest DFO notices</a></li>
    </ul>
  </li>
  <li class="path">
    <h2>Curious about the fishery?</h2>
    <ul>
      <li><a href="{{ '/about/our-fishery/' | relative_url }}">About our fishery</a></li>
      <li><a href="{{ '/research/projects/' | relative_url }}">Research projects</a></li>
      <li><a href="{{ '/news/' | relative_url }}">News</a></li>
    </ul>
  </li>
</ul>

<section class="feature">
  <img src="{{ '/assets/images/almq-lobster.jpg' | relative_url }}" alt="Close-up of a hard-shell lobster in a tote on a fishing boat. Photo © Southwest Lobster Science Society." width="1200" height="800" loading="lazy">
  <div class="feature-text">
    <p class="eyebrow">Our research</p>
    <h2>Atlantic Lobster Moult and Quality Survey</h2>
    <p>Each season, fishermen, buyers and scientists at Université Sainte-Anne sample lobsters across LFAs 33 and 34 for shell hardness, blood protein and moult stage. It is one of the lobster industry's most important scientific data sets, and helps everyone know what quality to expect at the start of the season.</p>
    <p><a class="button" href="{{ '/research/projects/lobster-moult-and-quality/' | relative_url }}">See the survey and reports</a></p>
    <p class="feature-link"><a href="{{ '/assets/files/LQ_2026-Preseason-Summary-Report-rev2.pdf' | relative_url }}">Latest: 2026-27 pre-season report (PDF)</a></p>
  </div>
</section>

<h2>Latest news</h2>
<ul class="post-list">
{% for post in site.posts limit: 3 %}
  <li>
    <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%B %-d, %Y" }}</time>
    {% if post.category %}<span class="tag">{{ post.category }}</span>{% endif %}
    <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
  </li>
{% endfor %}
</ul>
<p><a href="{{ '/news/' | relative_url }}">All news and DFO notices</a></p>

<section class="awards">
  <h2>Recognized for our work</h2>
  <ul>
    <li>2019 Gulf of Maine Council on the Marine Environment industry award</li>
    <li>2020 Nova Scotia Minister's Award of Excellence</li>
  </ul>
  <p><a href="{{ '/about/awards-and-partners/' | relative_url }}">Awards and partners</a></p>
</section>

<section class="home-contact">
  <h2>Visit or call</h2>
  <p>{{ site.data.contact.address }}<br>
  {{ site.data.contact.phone }} · <a href="mailto:{{ site.data.contact.email }}">{{ site.data.contact.email }}</a><br>
  {{ site.data.contact.office_hours }}</p>
</section>
