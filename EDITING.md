# How to update the website

Everything is done in your web browser on github.com. Changes go live by
themselves about two minutes after you save.

## Change the words on a page

1. Open the repository on github.com and click into the page's folder, for example `membership`, then the page, for example `why-join.md`.
2. Click the pencil icon (**Edit this file**).
3. Change the text. Leave the lines between the two `---` lines at the top alone, except the `title` and `summary`.
4. Click **Commit changes...**, write a short note such as "Update bursary deadline", and click **Commit changes**.

### Formatting cheat sheet

| You type | You get |
|---|---|
| `## Heading` | A section heading |
| `**bold**` | **bold** |
| `- item` | A bullet point |
| `1. item` | A numbered list |
| `[link text](https://example.com)` | A link |
| A blank line | A new paragraph |

## Add a news item or DFO notice

1. Open the `_posts` folder and click **Add file > Create new file**.
2. Name it with the date and a few words, for example `2027-02-03-season-opening-notice.md`.
3. Paste this at the top and fill it in:

   ```
   ---
   title: Season opening notice
   category: DFO notice
   ---

   The text of the news item goes here.
   ```

4. Use `category: News` for association news, or `category: DFO notice` for notices.
5. Click **Commit changes**. It appears at the top of the News page and on the home page.

To attach a PDF (such as a DFO notice), upload it into the `assets/files` folder with **Add file > Upload files**, then link to it in the news item:
`[Read the notice (PDF)](/cla-website/assets/files/notice-name.pdf)`
(After launch, drop the `/cla-website` part.)

## Add a research project

Create a page in `research/projects/` (copy an existing one). In the top section, `project: current` lists it under research projects, and `project: past` lists it under past projects. `order` sets its position.

## Turn on the online forms

The contact and membership forms use Formspree (free for up to 50 messages a month). Sign up at formspree.io with the office email, create a form, and paste its ID into `_data/forms.yml`. Until then, those pages show the phone number and email instead.

## Turn on PayPal payments

In your PayPal business account, create a "Buy Now" button for the membership dues. PayPal gives you a hosted button ID (letters and numbers). Paste it between the quotes after `paypal_button_id:` in `_data/membership.yml`. A "Pay with PayPal" button then appears on the Join or renew page.

## Change contact details, office hours or dues

These show on many pages but live in one place:

- `_data/contact.yml`: address, phone, email, office hours
- `_data/membership.yml`: dues and the bycatch fee note
- `_data/king_lobster.yml`: the King Lobster issue list

Edit the text between the quotes and commit. Every page updates.

## Add a page or change the menu

1. Create the page in the right folder (for example `safety/ice-safety.md`), starting with:

   ```
   ---
   title: Ice safety
   summary: One sentence about the page.
   ---
   ```

2. Open `_data/navigation.yml` and add a line under the section, matching the others:
   `    - { title: Ice safety, url: /safety/ice-safety/ }`

Keep the menu to two levels: a section and its pages.

## If something goes wrong

- The **Actions** tab shows each publish. A red cross means the change didn't publish; click it to see why. It is usually a missing `---` or quote mark.
- Every change is saved in the history. Open a file and click **History** to see or undo earlier versions.
