---
title: Contact
summary: "Call, email or drop by the office in Yarmouth."
---

{% assign c = site.data.contact %}
- **Phone:** [{{ c.phone }}](tel:+1{{ c.phone | remove: ' ' | remove: '(' | remove: ')' | remove: '-' }})
- **Email:** [{{ c.email }}](mailto:{{ c.email }})
- **Office hours:** {{ c.office_hours }}
- **Address:** {{ c.address }} ([map]({{ c.map_url }}))
- **Social:** [Facebook group]({{ c.facebook }}) · [Instagram]({{ c.instagram }})

{% if site.data.forms.contact != "" %}
## Send us a message

<form class="form" action="https://formspree.io/f/{{ site.data.forms.contact }}" method="POST">
  <label>Your name <input name="name" required></label>
  <label>Your email <input name="email" type="email" required></label>
  <label>Phone <input name="phone" type="tel"></label>
  <label>Subject <input name="_subject"></label>
  <label>Message <textarea name="message" rows="6" required></textarea></label>
  <button class="button" type="submit">Send</button>
</form>
{% endif %}
