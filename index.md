---
layout: default
title: Home
---

<section class="hero">
  <h1>{{ site.title }}</h1>
  <p class="lead">Representing lobster harvesters in LFA 34 and LFA 35 in southwest Nova Scotia since 2014.</p>
  <a class="button" href="{{ '/membership/join-or-renew/' | relative_url }}">Join or renew</a>
</section>

<ul class="paths">
  <li class="path">
    <h2>Fishing in LFA 34 or 35?</h2>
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

<h2>Latest news</h2>
<ul class="post-list">
{% for post in site.posts limit: 3 %}
  <li>
    <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%B %-d, %Y" }}</time>
    <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
  </li>
{% endfor %}
</ul>
