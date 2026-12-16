---
title: Latest news and DFO notices
summary: "News from the association and notices from Fisheries and Oceans Canada, newest first."
redirect_from:
  - /cla-news/
  - /dfo-notifications/
---

<ul class="post-list">
{% for post in site.posts %}
  <li>
    <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%B %-d, %Y" }}</time>
    {% if post.category %}<span class="tag">{{ post.category }}</span>{% endif %}
    <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
  </li>
{% endfor %}
</ul>

More in this section: [King Lobster magazine]({{ '/news/king-lobster/' | relative_url }}) · [Community]({{ '/news/community/' | relative_url }}) · [Useful links]({{ '/news/useful-links/' | relative_url }})
