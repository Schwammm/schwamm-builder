<div align="center">
  <img
    src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=36&pause=1500&color=EF4444&center=true&vCenter=true&width=360&lines=SCHWAMM-BUILDER"
    alt="schwamm-builder"
  />
  <br>
  <img
    src="https://placehold.co/460x460/000000/EF4444?text=SCHWAMM%0ABUILDER&font=fira-code"
    width="420"
    height="420"
    alt="SCHWAMM BUILDER"
    style="border-radius: 14px; margin-top: 12px;"
  />
</div>

<div align="center">
  <img
    src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=28&pause=1500&color=EF4444&center=true&vCenter=true&width=160&lines=1.2.2"
    alt="1.2.2"
  />
</div>

<p align="center">
  <a href="https://www.npmjs.com/package/schwamm-builder">
    <img src="https://img.shields.io/badge/npm-schwamm--builder-EF4444?labelColor=000000&style=for-the-badge&logo=npm&logoColor=white" alt="npm">
  </a>
  <a href="https://github.com/Schwammm/schwamm-builder">
    <img src="https://img.shields.io/badge/GitHub-schwamm--builder-EF4444?labelColor=000000&style=for-the-badge&logo=github&logoColor=white" alt="GitHub">
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/npm/dt/schwamm-builder?color=EF4444&labelColor=000000&style=for-the-badge" alt="total downloads">
  <img src="https://img.shields.io/badge/node-18%2B-EF4444?labelColor=000000&style=for-the-badge&logo=node.js&logoColor=white" alt="node 18+">
  <img src="https://img.shields.io/badge/license-MIT-EF4444?labelColor=000000&style=for-the-badge" alt="license">
</p>

<p align="center">
  <b>Fluent, chainable WhatsApp message builders for Baileys</b><br>
  <i>Buttons, lists, carousels, location cards, bookings, events, rich AI widgets, quizzes, HTML apps, payments, albums, polls &amp; more.</i>
</p>

```bash
npm i @whiskeysockets/baileys schwamm-builder
```

---

## Changelog

### 1.2.2
- **Added (`RichBuilder`):** `.xTask()`, `.xFile()`, `.xQuiz()`, `autoHeight: true` option for `.xHtml()` / `.xTabs()`, updated Meta AI `contextInfo`
- **Added (`InteractiveBuilder`):** `.xLocationList()`, `.xBooking()`, `.xLocationBtn()`, `.xVoicecall()`, `.xVideocall()`, `.xEvent()`
- **Added (`PaymentBuilder`):** `.xPayreview()`
- **Added (`OtherBuilder`):** `.xAlbum()`, `.xPtv()`, `.xLocation()`, `.xPoll()`, `.xPollResult()`
- **Changed (`RichBuilder`):** Renamed `.xCodeV1()` → `.xCode()` and `.xTableV1()` → `.xTable()` (removed broken/duplicate V2 variants)
- **Removed (patched by WhatsApp):** `.xImage()`, `.xIcon()`, `.xIcons()`, `.xReels()` from `RichBuilder`; `.xReminder()` from `InteractiveBuilder`; `ai` flag from `.xOpts()`
- **Updated (`Readme`)**

### 1.2.1
- Fixed index errors

### 1.2.0
- Fixed `.xOpts({ status })` issues
- Added `.xLabel()` to `RichBuilder`
- Full README update

---

## Table of Contents

- [Requirements](#requirements)
- [Quick Start](#quick-start)
- [Handling Button / List Clicks](#handling-button--list-clicks)
- [Builders Overview](#builders-overview)
- [Interactive Messages](#interactive-messages)
- [Rich Messages](#rich-messages)
- [Payment Messages](#payment-messages)
- [Other Messages](#other-messages)
- [Global Flags (xOpts)](#global-flags-xopts)
- [License](#license)

---

## Requirements

| Requirement | Value |
|---|---|
| **Node.js** | `18+` |
| **Peer dependency** | `@whiskeysockets/baileys` |
| **Optional dependency** | `sharp` *(auto-resizes thumbnails to 300×300 JPEG for `.xLocationList()`)* |
| **License** | `MIT` |

Your bot owns the WhatsApp socket. `schwamm-builder` only builds payloads and sends them through that socket.

> [!IMPORTANT]
> Do **not** mix `interactive`, `rich`, `payment`, and `other` in a single message. Use **one** builder per `.send()`.

---

## Quick Start

```js
const Builder = require('schwamm-builder');

await Builder.interactive()
  .xText('Hello World')
  .xFooter('Schwamm Builder')
  .xButton('Click me', 'action_id')
  .send(sock, jid);
```

`jid` can be a JID string or an object carrying `id`, `jid`, `remoteJid`, or `chat`.

---

## Handling Button / List Clicks

Clicks are **not** handled inside the builders. Wire `Builder.handleSelection` **once** in your `messages.upsert` handler before normal text command parsing:

```js
const Builder = require('schwamm-builder');

if (await Builder.handleSelection(msg, sock, commands)) return;
```

`handleSelection` reads the selected ID from interactive, button, template, list, and native-flow responses and calls `command.selected(sock, s, selectedId)` on every command that defines it.

<details>
<summary><b>Low-level helper (<code>parseSelection</code>)</b></summary>

```js
const { parseSelection } = require('schwamm-builder');

const selectedId = parseSelection(msg);
if (selectedId) {
  console.log('Selected:', selectedId);
}
```

Supported incoming response types:
- `interactiveResponseMessage` / `nativeFlowResponseMessage` (`paramsJson` → `id`)
- `buttonsResponseMessage` (`selectedButtonId`)
- `listResponseMessage` (`singleSelectReply.selectedRowId`)
- `templateButtonReplyMessage` (`selectedId`)

</details>

<details>
<summary><b>Command with <code>selected</code> handler</b></summary>

```js
const Builder = require('schwamm-builder');

module.exports = {
  name: 'menu',

  async run(sock, s) {
    await Builder.interactive()
      .xText('Choose an option')
      .xButton('Option A', 'opt_a')
      .xButton('Option B', 'opt_b')
      .send(sock, s.chat);
  },

  async selected(sock, s, selectedId) {
    if (selectedId === 'opt_a') await s.m.reply('You picked A');
    if (selectedId === 'opt_b') await s.m.reply('You picked B');
  }
};
```

</details>

---

## Builders Overview

| Builder | Purpose | Best for |
|---|---|---|
| `Builder.interactive()` | Buttons, lists, nested lists, location cards, carousels, bookings, events | Menus, user actions, scheduling |
| `Builder.rich()` | Unified AI-style rich sections | Tables, code, quizzes, tasks, files, posts, products, HTML & tabs |
| `Builder.payment()` | Payment requests, orders, products, checkout reviews | Commerce & payment flows |
| `Builder.other()` | Text, media, albums, video notes, locations, polls & poll results | Standard & media messages |

---

## Interactive Messages

Buttons, lists, nested lists, location cards, bookings, events, offers, and carousels.

<details>
<summary><b>Basic buttons</b></summary>

```js
await Builder.interactive()
  .xText('Choose an option')
  .xFooter('My Bot')
  .xButton('Option 1', 'opt1')
  .xButton('Option 2', 'opt2')
  .xButton('Review', 'review', 'REVIEW')
  .send(sock, jid);
```

Bulk quick-reply buttons:

```js
.xButtons([
  { label: 'Yes', id: 'yes' },
  { label: 'No', id: 'no' },
  { label: 'Maybe', id: 'maybe', icon: 'REVIEW' }
])
```

</details>

<details>
<summary><b>Button types</b></summary>

| Method | Alias | Type | Use case |
|---|---|---|---|
| `.xButton(text, id?, icon?)` | — | `quick_reply` | Simple choices |
| `.xButtons(list)` | — | `quick_reply[]` | Add multiple quick replies |
| `.xUrlButton(text, url, { icon?, useWebview? })` | `.xUrl()` | `cta_url` | Open external links |
| `.xCallButton(text, phone, icon?)` | `.xCall()` | `cta_call` | Dial phone number |
| `.xCopyButton(text, code, icon?)` | `.xCopy()` | `cta_copy` | Copy text / promo code |
| `.xVoicecall(text?, id?, icon?)` | — | `voice_call` | WhatsApp voice call |
| `.xVideocall(text?, id?, icon?)` | — | `video_call` | WhatsApp video call |
| `.xLocationBtn(text?, icon?)` | — | `send_location` | Request user location |

</details>

<details>
<summary><b>Voice Call button (<code>.xVoicecall()</code>)</b></summary>

```js
await Builder.interactive()
  .xText('Start a WhatsApp voice call')
  .xFooter('My Bot')
  .xVoicecall('Voice Call', 'vc_1')
  .send(sock, jid);
```

</details>

<details>
<summary><b>Video Call button (<code>.xVideocall()</code>)</b></summary>

```js
await Builder.interactive()
  .xText('Start a WhatsApp video call')
  .xFooter('My Bot')
  .xVideocall('Video Call', 'vidc_1')
  .send(sock, jid);
```

</details>

<details>
<summary><b>Location button (<code>.xLocationBtn()</code>)</b></summary>

```js
await Builder.interactive()
  .xText('Please share your current location.')
  .xFooter('My Bot')
  .xLocationBtn('Share location')
  .send(sock, jid);
```

</details>

<details>
<summary><b>Header image (<code>.xTitle()</code> + <code>.xImage()</code>)</b></summary>

```js
await Builder.interactive()
  .xTitle('Banner Title')
  .xImage('https://example.com/banner.jpg')
  .xText('Interactive message with image header')
  .xFooter('My Bot')
  .xButton('Continue', 'go')
  .send(sock, jid);
```

`xImage` accepts a URL or Buffer.

</details>

<details>
<summary><b>List (<code>.xList()</code> / <code>.xListRows()</code>)</b></summary>

```js
await Builder.interactive()
  .xText('Select a category')
  .xFooter('My Bot')
  .xList('Categories', [
    {
      title: 'Accounts',
      rows: [
        { title: 'Profile', id: 'profile', description: 'View your profile' },
        { title: 'Settings', id: 'settings', description: 'Manage settings' }
      ]
    },
    {
      title: 'Support',
      rows: [
        { title: 'Help', id: 'help', description: 'Get help' }
      ]
    }
  ], 'REVIEW')
  .send(sock, jid);
```

Shorthand for a single section:

```js
.xListRows('Select', [
  { title: 'Option A', id: 'a', description: 'First option' },
  { title: 'Option B', id: 'b', description: 'Second option' }
], 'Settings')
```

</details>

<details>
<summary><b>Nested List (<code>.xNestedList()</code>)</b></summary>

```js
await Builder.interactive()
  .xText('System Settings')
  .xFooter('My Bot')
  .xNestedList('Configure', 'Settings')
  .xList('Security', [{
    title: 'Security',
    rows: [
      { title: 'Enable', id: 'sec_on' },
      { title: 'Disable', id: 'sec_off' }
    ]
  }], 'REVIEW')
  .xList('Alerts', [{
    title: 'Alerts',
    rows: [
      { title: 'Enable', id: 'al_on' },
      { title: 'Disable', id: 'al_off' }
    ]
  }], 'CALL')
  .send(sock, jid);
```

</details>

<details>
<summary><b>Location List Card (<code>.xLocationList()</code>)</b></summary>

Sends a location-header `buttonsMessage` card with a custom thumbnail banner (`0,0` coordinates by default so WhatsApp renders your image instead of a map) and up to **3** buttons and/or `single_select` lists.

```js
await Builder.interactive()
  .xLocationList({
    title: 'Schwamm V5 Menu',
    subtitle: 'Location Header Card',
    text: 'Pick a quick button or open the list below.',
    footer: 'My Bot',
    image: 'https://example.com/banner.jpg'
  })
  .xList('Open List', [
    {
      title: 'Category 1',
      rows: [
        { header: 'NEW', title: 'Item 1', description: 'First item', id: 'loc_1' },
        { title: 'Item 2', description: 'Second item', id: 'loc_2' }
      ]
    }
  ])
  .xButton('Button 1', 'loc_btn_1')
  .xButton('Button 2', 'loc_btn_2')
  .send(sock, jid);
```

| Option | Description |
|---|---|
| `title` | Bold header title under the banner image |
| `subtitle` | Subtitle line under the title |
| `text` / `body` | Main body text |
| `footer` | Footer text |
| `image` / `thumbnail` | URL, local path, or Buffer *(auto-resized to 300×300 JPEG if `sharp` is installed)* |
| `latitude` / `longitude` | Coordinates (default `0`, `0`) |
| `buttons` | Optional array (or chain `.xButton()` / `.xList()` / `.xListRows()`, max 3) |

</details>

<details>
<summary><b>Booking Confirmation (<code>.xBooking()</code>)</b></summary>

Sends WhatsApp's native appointment / booking confirmation card.

```js
await Builder.interactive()
  .xBooking({
    title: 'Appointment Confirmed',
    text: 'Your appointment is confirmed.',
    footer: 'My Bot',
    location: 'Berlin Mitte',
    start: Date.now() + 86400000,
    end: Date.now() + 90000000,
    email: 'info@example.com'
  })
  .send(sock, jid);
```

| Option | Description |
|---|---|
| `title` | Card header title |
| `text` / `body` | Card body text |
| `footer` | Optional footer text |
| `location` | Meeting location string |
| `start` / `startDatetime` | Start time (`Date`, timestamp, or ISO string — converted to UTC ISO) |
| `end` / `endDatetime` | End time (`Date`, timestamp, or ISO string — converted to UTC ISO) |
| `email` | Optional contact email |

</details>

<details>
<summary><b>Event Card (<code>.xEvent()</code>)</b></summary>

Sends a native WhatsApp Event card with RSVP support.

```js
const startTime = Math.floor(Date.now() / 1000) + 3600;

await Builder.interactive()
  .xEvent({
    name: 'Release Party',
    description: 'Live demo and Q&A',
    location: {
      latitude: 52.52,
      longitude: 13.405,
      name: 'Berlin'
    },
    joinLink: 'https://call.whatsapp.com/video/example',
    startTime,
    endTime: startTime + 3600,
    extraGuestsAllowed: true
  })
  .send(sock, jid);
```

| Option | Description |
|---|---|
| `name` | Event title |
| `description` | Event description |
| `startTime` / `endTime` | Unix seconds, ms timestamp, `Date`, or ISO string |
| `location` | Optional `{ latitude, longitude, name, address? }` |
| `joinLink` | Optional call / meeting link |
| `extraGuestsAllowed` | Allow "+1" guests (default `false`) |
| `isCanceled` | Mark event as canceled (default `false`) |

</details>

<details>
<summary><b>Offers (<code>.xOffer()</code>)</b></summary>

```js
await Builder.interactive()
  .xText('Special deal just for you')
  .xOffer('Limited offer', {
    url: 'https://example.com/pay',
    code: 'SAVE20',
    expiration: Math.floor(Date.now() / 1000) + 3600
  })
  .xButton('Claim', 'claim')
  .send(sock, jid);
```

</details>

<details>
<summary><b>Carousel (<code>.xCard()</code> / <code>.xCards()</code>)</b></summary>

```js
const img = 'https://example.com/product.jpg';

await Builder.interactive()
  .xText('Browse products')
  .xFooter('Shop')
  .xCard({
    title: 'Product 1',
    text: 'Premium version',
    image: img
  })
  .xButton('Buy', 'buy_1', 'REVIEW')
  .xUrlButton('Details', 'https://example.com/product-1')
  .xCard({
    title: 'Product 2',
    text: 'Standard version',
    image: img
  })
  .xList('Options', [{
    title: 'Version',
    rows: [
      { title: 'Monthly', id: 'monthly' },
      { title: 'Yearly', id: 'yearly' }
    ]
  }], 'REVIEW')
  .send(sock, jid);
```

You can also pass buttons inside each card object or use `.xCards([...])`.

</details>

<details>
<summary><b>Nested Carousel</b></summary>

```js
const img = 'https://example.com/product.jpg';

await Builder.interactive()
  .xText('Settings & products')
  .xFooter('My Bot')
  .xCard({
    title: 'Account',
    text: 'Manage your account',
    image: img
  })
  .xNestedList('Options', 'Account Settings')
  .xList('Profile', [{
    title: 'Profile',
    rows: [
      { title: 'Edit name', id: 'edit_name' },
      { title: 'Change email', id: 'change_email' }
    ]
  }], 'REVIEW')
  .xList('Privacy', [{
    title: 'Privacy',
    rows: [
      { title: 'Public', id: 'pub' },
      { title: 'Private', id: 'priv' }
    ]
  }], 'CALL')
  .xCard({
    title: 'Support',
    text: 'Get help',
    image: img
  })
  .xList('Help', [{
    title: 'Topics',
    rows: [
      { title: 'FAQ', id: 'faq' },
      { title: 'Contact', id: 'contact' }
    ]
  }], 'REVIEW')
  .send(sock, jid);
```

</details>

---

## Rich Messages

Unified Meta AI-style rich sections. Rendering is **client-dependent**.

<details>
<summary><b>Text &amp; Headers</b></summary>

```js
await Builder.rich()
  .xHeader('Title')
  .xBody('Markdown body text')
  .xTip('Small metadata text inside message')
  .xFooter('Open website', 'https://example.com')
  .xInfo('Disclaimer shown under the entire message')
  .send(sock, jid);
```

| Method | Purpose | Location |
|---|---|---|
| `.xHeader(text)` | Main heading | Inside message |
| `.xBody(text)` | Body content (supports Markdown) | Inside message |
| `.xTip(text)` | Small info text | Inside message (metadata style) |
| `.xFooter(text, url?)` | Footer CTA button | Bottom action row |
| `.xInfo(text)` | Disclaimer text | **Under entire message** (`botMetadata`) |

</details>

<details>
<summary><b>Labels (<code>.xLabel()</code>)</b></summary>

```js
await Builder.rich()
  .xLabel('LIVE', { bg: '#22C55E', color: '#FFFFFF' })
  .xLabel('OK', {
    bg: '#22C55E',
    color: '#111827',
    before: 'Status:',
    after: '!'
  })
  .send(sock, jid);
```

| Option | Description |
|---|---|
| `bg` / `background` | Badge background (`#RRGGBB` or `#RRGGBBAA`) |
| `color` / `textColor` | Badge text color |
| `before` | Text left of the badge (same row) |
| `after` | Text right of the badge (same row) |

</details>

<details>
<summary><b>Tasks (<code>.xTask()</code>)</b></summary>

```js
await Builder.rich()
  .xTask('Daily Backup', 'Every day at 18:00')
  .send(sock, jid);
```

Also accepts an options object (`taskId` defaults to a generated UUID):

```js
.xTask({
  title: 'Server Check',
  subtitle: 'Hourly',
  taskId: 'custom-task-id'
})
```

</details>

<details>
<summary><b>Files (<code>.xFile()</code>)</b></summary>

Uploads a Buffer, UTF-8 string, local file path, or URL and renders a rich file card.

```js
const report = Buffer.from('Status: OK\nVersion: 1.2.2\n', 'utf8');

await Builder.rich()
  .xFile(report, {
    title: 'report.txt',
    fileName: 'report.txt',
    extension: 'txt',
    mimetype: 'text/plain',
    pageCount: 1
  })
  .send(sock, jid);
```

| Option | Description |
|---|---|
| `title` | Display title on the file card |
| `fileName` | Uploaded file name |
| `extension` | File extension badge (e.g. `txt`, `pdf`, `html`) |
| `mimetype` | MIME type (auto-guessed if omitted) |
| `pageCount` | Page count hint (default `1`) |

</details>

<details>
<summary><b>Quizzes (<code>.xQuiz()</code>)</b></summary>

Renders an interactive Meta AI quiz card with answer validation and explanations.

```js
await Builder.rich()
  .xQuiz({
    title: 'Quick Quiz',
    subject: 'General',
    questions: [
      {
        question: '2 + 2 = ?',
        options: ['3', '4', '5'],
        correctIndices: [1],
        explanation: '2 + 2 equals 4.'
      },
      {
        question: 'Which library powers this?',
        options: ['Baileys', 'Express', 'React'],
        correctIndices: [0],
        explanation: 'Built on @whiskeysockets/baileys.'
      }
    ]
  })
  .send(sock, jid);
```

| Field | Description |
|---|---|
| `title` | Quiz card title |
| `subject` | Optional subject label |
| `questions[].question` | Question text |
| `questions[].options` | Array of answer strings |
| `questions[].correctIndices` | Zero-based indices of correct option(s) |
| `questions[].explanation` | Optional explanation shown after answering |

</details>

<details>
<summary><b>Links (<code>.xLink()</code>)</b></summary>

```js
await Builder.rich()
  .xLink('Open website', 'https://example.com')
  .send(sock, jid);
```

</details>

<details>
<summary><b>Copy (<code>.xCopy()</code>)</b></summary>

```js
await Builder.rich()
  .xCopy('SAVE20')
  .send(sock, jid);
```

</details>

<details>
<summary><b>Scroll text (<code>.xScrollText()</code>)</b></summary>

```js
await Builder.rich()
  .xScrollText([
    'Simple text card',
    { text: 'Card with content\nMultiline support' },
    { text: 'Heading\nBody text', isHeading: true }
  ])
  .send(sock, jid);
```

Set `isHeading: true` to turn the first line of a card into a heading.

</details>

<details>
<summary><b>Tables (<code>.xTable()</code>)</b></summary>

```js
await Builder.rich()
  .xTable('Users', [
    ['Name', 'Role', 'Status'],
    ['Alice', 'Admin', 'Active'],
    ['Bob', 'User', 'Inactive']
  ], { isHeading: true })
  .send(sock, jid);
```

</details>

<details>
<summary><b>Code blocks (<code>.xCode()</code>)</b></summary>

```js
await Builder.rich()
  .xCode('const x = 42;\nconsole.log(x);', 'javascript')
  .send(sock, jid);
```

</details>

<details>
<summary><b>Sources (<code>.xSources()</code>)</b></summary>

```js
await Builder.rich()
  .xSources([
    {
      name: 'Wikipedia',
      url: 'https://en.wikipedia.org',
      subtitle: 'Web',
      favicon: 'https://en.wikipedia.org/favicon.ico'
    }
  ])
  .send(sock, jid);
```

</details>

<details>
<summary><b>Citations (<code>.xCitations()</code>)</b></summary>

```js
await Builder.rich()
  .xCitations([
    {
      title: 'Article',
      url: 'https://example.com/article',
      snippet: 'Key excerpt'
    }
  ])
  .send(sock, jid);
```

</details>

<details>
<summary><b>Suggestions (<code>.xSuggestions()</code>)</b></summary>

```js
await Builder.rich()
  .xSuggestions([
    'Tell me more',
    'Explain differently',
    'Show examples'
  ])
  .send(sock, jid);
```

</details>

<details>
<summary><b>Posts (<code>.xPosts()</code>)</b></summary>

```js
await Builder.rich()
  .xPosts([{
    username: 'schwamm',
    title: 'Release Highlights',
    thumbnail_url: 'https://example.com/thumb.jpg',
    post_url: 'https://example.com/post',
    is_verified: true,
    likes_count: 1250,
    comments_count: 45,
    shares_count: 12
  }])
  .send(sock, jid);
```

</details>

<details>
<summary><b>Products (<code>.xProduct()</code> / <code>.xProducts()</code>)</b></summary>

```js
await Builder.rich()
  .xProducts([{
    title: 'Premium Ebook',
    brand: 'Schwamm',
    price: '9.99 EUR',
    product_url: 'https://example.com/shop',
    image_url: 'https://example.com/product.jpg'
  }])
  .send(sock, jid);
```

Single card shortcut: `.xProduct({ ... })`.

</details>

<details>
<summary><b>Action widgets (<code>.xActionRow()</code> / <code>.xActionCarousel()</code>)</b></summary>

```js
await Builder.rich()
  .xActionRow('Quick actions', [
    { label: 'Start', toast: 'Starting...' },
    { label: 'Cancel', toast: 'Cancelled' }
  ])
  .send(sock, jid);

await Builder.rich()
  .xActionCarousel([
    { title: 'Card 1', ctas: [{ label: 'Go', toast: 'Navigating...' }] },
    { title: 'Card 2', ctas: [{ label: 'Learn more' }] }
  ])
  .send(sock, jid);
```

</details>

<details>
<summary><b>Social profiles (<code>.xSocial()</code>)</b></summary>

```js
await Builder.rich()
  .xHeader('Lookup')
  .xBody('Profile links')
  .xSocial('instagram', 'example')
  .xSocial('facebook', 'example', 'See results')
  .xSocial('threads', 'example')
  .xSocial('website', 'https://example.com', 'Open site')
  .send(sock, jid);
```

| Arg | Description |
|---|---|
| `service` | `instagram` / `ig`, `facebook` / `fb`, `threads`, `telegram` / `tg`, `website` / `web` |
| `name` | Handle (without `@`) or full URL |
| `label` | Chip label (default `See results`) |

</details>

<details>
<summary><b>HTML (<code>.xHtml()</code> &amp; <code>autoHeight</code>)</b></summary>

```js
const html = `
<style>
  body { margin: 0; padding: 12px; font-family: sans-serif; }
</style>
<div>
  <h3>Hello</h3>
  <p>Interactive HTML &amp; JS works here.</p>
</div>`;

await Builder.rich()
  .xHtml(html, { autoHeight: true })
  .send(sock, jid);
```

| Option | Description |
|---|---|
| `autoHeight` | Injects `window.AndroidBridge.updateSize(h)` with resize/mutation observers so the WebView grows automatically |

</details>

<details>
<summary><b>HTML Sounds (local files only)</b></summary>

In HTML call `play('id')`.

```js
await Builder.rich()
  .xHtml(`<div>hi</div>`, {
    sound: './sounds/beep.mp3',
    volume: 1,
    loop: false,
    autoplay: true
  })
  .send(sock, jid);
```

```js
await Builder.rich()
  .xHtml(`
    <button onclick="play('win')">Win</button>
    <button onclick="play('lose')">Lose</button>
  `, {
    sounds: {
      win: './sounds/win.mp3',
      lose: './sounds/lose.mp3'
    },
    volume: 1,
    loop: false
  })
  .send(sock, jid);
```

| Option | Description |
|---|---|
| `sound` | Single local audio file → ID `default` (`play('default')`) |
| `sounds` | Map of ID → local file path |
| `volume` | Audio gain (default `1`) |
| `loop` | Loop playback (default `false`) |
| `autoplay` | `true` = play default/first sound on open, or a specific sound ID string |

</details>

<details>
<summary><b>Tabs (<code>.xTabs()</code>)</b></summary>

```js
await Builder.rich()
  .xBody('Optional text above the tabs')
  .xTabs([
    { name: 'Info', type: 'text', content: 'Hello from a tab' },
    {
      name: 'Data',
      type: 'table',
      content: [
        ['Name', 'Value'],
        ['A', '1'],
        ['B', '2']
      ]
    },
    {
      name: 'Code',
      type: 'code',
      content: 'console.log("hi")',
      language: 'javascript'
    },
    {
      name: 'UI',
      type: 'html',
      content: '<div style="padding:12px">HTML tab</div>',
      options: { autoHeight: true }
    }
  ])
  .send(sock, jid);
```

Multiple sections inside a single tab:

```js
.xTabs([
  {
    name: 'Mixed',
    sections: [
      { type: 'text', content: '**Intro**' },
      {
        type: 'table',
        content: [
          ['Cmd', 'Desc'],
          ['ping', 'Latency']
        ]
      },
      {
        type: 'code',
        content: 'await Builder.rich().send(sock, jid)',
        language: 'javascript'
      }
    ]
  }
])
```

| Option | Description |
|---|---|
| `name` | Tab title |
| `type` | `text` \| `table` \| `code` \| `html` |
| `content` | Text, table rows, code string, or HTML |
| `language` | Code language (default `javascript`) |
| `sections` | Multiple blocks in one tab (overrides `type`) |
| `options` | HTML only: `autoHeight`, `sound` / `sounds`, `volume`, `loop`, `autoplay` |
| `id` | Optional tab ID (auto-UUID otherwise) |

</details>

<details>
<summary><b>Complete Rich Example</b></summary>

```js
await Builder.rich()
  .xHeader('Schwamm Builder')
  .xLabel('V5', { bg: '#EF4444', color: '#FFFFFF', before: 'Release:' })
  .xBody('Build rich WhatsApp messages with fluent APIs.')
  .xTask('Daily Sync', 'Every day at 18:00')
  .xScrollText([
    { text: 'Interactive\nButtons, lists, carousels, events', isHeading: true },
    { text: 'Rich\nTables, code, quizzes, files, HTML', isHeading: true },
    { text: 'Payment\nRequests, orders, products, reviews', isHeading: true }
  ])
  .xSocial('website', 'https://www.npmjs.com/package/schwamm-builder', 'Open npm')
  .xLink('View docs', 'https://github.com/Schwammm/schwamm-builder')
  .xCopy('SCHWAMM-V5')
  .xSuggestions(['Show examples', 'How to install'])
  .xTip('Fluent API for @whiskeysockets/baileys')
  .xInfo('Built by Schwamm')
  .send(sock, jid);
```

</details>

---

## Payment Messages

<details>
<summary><b>Request payment (<code>.xRequest()</code>)</b></summary>

```js
await Builder.payment()
  .xRequest({
    amount: 25,
    currency: 'EUR',
    text: 'Please pay 25 EUR for your order',
    from: 'me@s.whatsapp.net'
  })
  .send(sock, jid);
```

</details>

<details>
<summary><b>Order (<code>.xOrder()</code>)</b></summary>

```js
await Builder.payment()
  .xOrder({
    text: 'Thanks for your order!',
    amount: 67,
    currency: 'EUR',
    itemCount: 3,
    thumbnail: 'https://example.com/thumb.png'
  })
  .send(sock, jid);
```

`thumbnail` can be a URL or Buffer.

</details>

<details>
<summary><b>Product (<code>.xProduct()</code>)</b></summary>

```js
await Builder.payment()
  .xProduct({
    title: 'Premium Plan',
    description: 'Unlimited features for 1 month',
    amount: 9.99,
    currency: 'EUR',
    image: 'https://example.com/product.png',
    productId: 'sku-premium',
    retailerId: '',
    businessOwnerJid: 'business@s.whatsapp.net'
  })
  .send(sock, jid);
```

`image` is required (URL or Buffer).

</details>

<details>
<summary><b>Review &amp; Pay (<code>.xPayreview()</code>)</b></summary>

Sends a native `review_and_pay` order-details card. `subtotal` and `total` are automatically calculated from `items` if omitted.

```js
await Builder.payment()
  .xPayreview({
    title: 'Review your order',
    text: 'Please confirm the items below.',
    footer: 'My Shop',
    currency: 'EUR',
    items: [
      { name: 'Pro Plan', price: 19.99, quantity: 1 },
      { name: 'Addon Pack', price: 4.99, quantity: 2 }
    ]
  })
  .send(sock, jid);
```

| Option | Description |
|---|---|
| `title` | Header title |
| `text` / `body` | Body text |
| `footer` | Optional footer |
| `currency` | ISO currency code (default `'EUR'`) |
| `items` | Array of `{ name, price \| amount, quantity }` |
| `subtotal` / `total` | Optional overrides (number or `{ value, offset }`) |
| `referenceId` | Optional order reference (auto-generated if omitted) |
| `orderType` | `'physical-goods'` (default) or `'digital-goods'` |
| `status` | Order status (default `'pending'`) |

</details>

---

## Other Messages

<details>
<summary><b>Text (<code>.xText()</code>)</b></summary>

```js
await Builder.other()
  .xText('Hello World')
  .send(sock, jid);
```

</details>

<details>
<summary><b>Image (<code>.xImage()</code>)</b></summary>

```js
await Builder.other()
  .xImage('https://example.com/pic.jpg', 'Look at this!')
  .send(sock, jid);
```

</details>

<details>
<summary><b>Video (<code>.xVideo()</code>)</b></summary>

```js
await Builder.other()
  .xVideo('https://example.com/video.mp4', 'Check this out')
  .send(sock, jid);
```

</details>

<details>
<summary><b>Video Note / PTV (<code>.xPtv()</code>)</b></summary>

```js
await Builder.other()
  .xPtv('https://example.com/clip.mp4')
  .send(sock, jid);
```

</details>

<details>
<summary><b>Sticker (<code>.xSticker()</code>)</b></summary>

```js
await Builder.other()
  .xSticker('https://example.com/sticker.webp')
  .send(sock, jid);
```

</details>

<details>
<summary><b>Audio (<code>.xAudio()</code>)</b></summary>

```js
await Builder.other()
  .xAudio('./audio.mp3')
  .send(sock, jid);

await Builder.other()
  .xAudio('./voice.ogg', { ptt: true })
  .send(sock, jid);
```

</details>

<details>
<summary><b>Album (<code>.xAlbum()</code>)</b></summary>

Groups multiple images and/or videos into a single native WhatsApp album.

```js
await Builder.other()
  .xAlbum([
    { image: 'https://example.com/photo1.jpg', caption: 'First photo' },
    { image: 'https://example.com/photo2.png', caption: 'Second photo' },
    { video: 'https://example.com/clip.mp4', caption: 'Bonus clip' }
  ])
  .send(sock, jid);
```

</details>

<details>
<summary><b>Location (<code>.xLocation()</code>)</b></summary>

```js
await Builder.other()
  .xLocation({
    latitude: 52.52,
    longitude: 13.405,
    name: 'Berlin',
    address: 'Alexanderplatz, Germany'
  })
  .send(sock, jid);
```

</details>

<details>
<summary><b>Poll (<code>.xPoll()</code>)</b></summary>

```js
await Builder.other()
  .xPoll('Best builder?', ['Schwamm Builder', 'Raw Baileys'], { selectableCount: 1 })
  .send(sock, jid);
```

</details>

<details>
<summary><b>Poll Result (<code>.xPollResult()</code>)</b></summary>

```js
await Builder.other()
  .xPollResult('Best builder?', [
    { name: 'Schwamm Builder', count: 99 },
    { name: 'Raw Baileys', count: 12 }
  ])
  .send(sock, jid);
```

</details>

---

## Global Flags (`xOpts`)

`.xOpts({...})` works across **all** builders (`interactive`, `rich`, `payment`, `other`).

<details>
<summary><b>Global Flags</b></summary>

```js
.xOpts({
  secure: true,
  forward: true,
  forwardedCount: 271,
  status: true,
  // status: 'order',
  // status: { type: 'order', text: 'Hi', itemCount: 1 },
  // status: { type: 'product', title: 'Item', price: 9.99, currency: 'EUR' },
  // status: { type: 'stickerpack', text: 'My Pack' },
  // status: { type: 'image' | 'video' | 'sticker' | 'text' },
  // status: { type: 'video', text: 'Clip', duration: 12 },
  bypassDownloadBtn: true,
  bypassDownloadBtnV2: true,
  bypassDownloadInterval: 2000,
  bypassDownloadMax: 0,
  deleteForMe: true
})
```

| Opt | Effect |
|---|---|
| `secure` | Adds secure meta / business attributes |
| `forward` | `true` / `false` — mark message as forwarded |
| `forwardedCount` | Forward score when `forward: true` (default `1`) |
| `status` | `true` \| type string \| `{ type, text, message, itemCount, title, price, currency, duration }` |
| `bypassDownloadBtn` | **V1** — attempt inline rich render instead of download prompt *(opt-in)* |
| `bypassDownloadBtnV2` | **V2** — periodic inline refresh for rich messages *(opt-in)* |
| `bypassDownloadInterval` | Delay in ms between V2 attempts (default `2000`) |
| `bypassDownloadMax` | Max V2 attempts (`0` = unlimited) |
| `deleteForMe` | After send, delete for sender only (others still see it) |

</details>

<details>
<summary><b>Status quote</b></summary>

```js
await Builder.other()
  .xText('Visible chat text')
  .xOpts({
    status: { type: 'order', text: 'Order line in quote', itemCount: 2 }
  })
  .send(sock, jid);
```

</details>

<details>
<summary><b>Forwarded</b></summary>

```js
await Builder.interactive()
  .xText('Forwarded message')
  .xButton('OK', 'ok')
  .xOpts({ forward: true, forwardedCount: 67 })
  .send(sock, jid);
```

</details>

<details>
<summary><b>Bypass download (rich)</b></summary>

**V1**

```js
await Builder.rich()
  .xHeader('Inline Rich')
  .xBody('Renders inline immediately.')
  .xOpts({ bypassDownloadBtn: true })
  .send(sock, jid);
```

**V2**

```js
await Builder.rich()
  .xHeader('Inline Rich')
  .xBody('Refreshes inline automatically.')
  .xOpts({
    bypassDownloadBtnV2: true,
    bypassDownloadInterval: 2000,
    bypassDownloadMax: 0
  })
  .send(sock, jid);
```

</details>

<details>
<summary><b>Delete for me only</b></summary>

```js
await Builder.other()
  .xText('Hidden on my device')
  .xOpts({ deleteForMe: true })
  .send(sock, jid);
```

</details>

<details>
<summary><b>Combined flags</b></summary>

```js
await Builder.other()
  .xText('Hi')
  .xOpts({
    secure: true,
    forward: true,
    forwardedCount: 3,
    status: { type: 'text' },
    deleteForMe: false
  })
  .send(sock, jid);
```

</details>

---

<p align="center">
  <strong>MADE BY SCHWAMM</strong>
</p>

## License

MIT
