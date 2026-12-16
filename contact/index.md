---
title: Contact
summary: "Call, email or visit the office."
---

{% assign c = site.data.contact %}
- **Office hours:** {{ c.office_hours }}
- **Phone:** [{{ c.phone }}](tel:{{ c.phone | remove: ' ' | remove: '(' | remove: ')' | remove: '-' }})
- **Email:** [{{ c.email }}](mailto:{{ c.email }})
- **Address:** {{ c.address }}

<p class="note">A contact form and map will be added in step 3 of the redesign.</p>
