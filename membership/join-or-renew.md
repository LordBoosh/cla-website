---
title: Join or renew
summary: "One membership, one fee, for every harvester in LFA 34 and LFA 35."
redirect_from:
  - /lfa-34-membership/
  - /associate-membership/
---

{% assign m = site.data.membership %}
{% assign c = site.data.contact %}
- **Annual dues:** {{ m.dues }} ({{ m.dues_breakdown }})
- **Who pays it:** {{ m.applies_to }}
- **Membership year:** {{ m.membership_year }}

New member? Ask the office about the new-member discount.

## How to pay

{% if m.paypal_button_id != "" %}
- **Online with PayPal or a credit card:**
  <form class="paypal" action="https://www.paypal.com/cgi-bin/webscr" method="post" target="_top">
    <input type="hidden" name="cmd" value="_s-xclick">
    <input type="hidden" name="hosted_button_id" value="{{ m.paypal_button_id }}">
    <input type="hidden" name="currency_code" value="CAD">
    <button class="button" type="submit">Pay {{ m.dues }} with PayPal</button>
  </form>
{% endif %}
- **eTransfer** to [{{ c.etransfer_email }}](mailto:{{ c.etransfer_email }}). Put your licence number in the message.
- **Cheque** payable to Coldwater Lobster Association, mailed to {{ c.address }}.
- **In person** at the office, {{ c.office_hours }}.

## Your details

{% if site.data.forms.membership != "" %}
Fill in this form so we can set up or update your membership. Then send your payment.

<form class="form" action="https://formspree.io/f/{{ site.data.forms.membership }}" method="POST">
  <input type="hidden" name="_subject" value="Membership: join or renew">
  <label>First name and initial <input name="first_name" required></label>
  <label>Last name <input name="last_name" required></label>
  <label>Company name (if any) <input name="company"></label>
  <label>Mailing address <input name="address" required></label>
  <label>Town <input name="town" required></label>
  <label>Postal code <input name="postal_code" required></label>
  <label>Home phone <input name="home_phone" type="tel" required></label>
  <label>Cell phone <input name="cell_phone" type="tel"></label>
  <label>Email <input name="email" type="email" required></label>
  <label>Lobster licence number <input name="licence_number" required></label>
  <label>LFA
    <select name="lfa" required><option value="">Choose one</option><option>LFA 34</option><option>LFA 35</option><option>Crew or associate company</option></select>
  </label>
  <label>Home port <input name="home_port" required></label>
  <label>Vessel name <input name="vessel_name"></label>
  <label>VRN <input name="vrn"></label>
  <label>How you'll pay
    <select name="payment" required><option value="">Choose one</option><option>eTransfer</option><option>Cheque</option><option>In person</option></select>
  </label>
  <button class="button" type="submit">Send my details</button>
</form>
{% else %}
Send us your name, mailing address, phone, email, licence number, home port, vessel name and VRN with your payment, or call {{ c.phone }} and we'll take them over the phone.
{% endif %}

## Bycatch monitoring fee

{{ m.bycatch_note }} Pay by cheque to Southwest Lobster Science Society, or eTransfer to [southwestlobster@gmail.com](mailto:southwestlobster@gmail.com). Ask the office for a registration form and this season's amount. [Read about bycatch monitoring]({{ '/research/industry-issues/#bycatch-monitoring' | relative_url }}).
