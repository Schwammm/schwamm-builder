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
    src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=28&pause=1500&color=EF4444&center=true&vCenter=true&width=160&lines=1.2.3"
    alt="1.2.3"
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
  <i>Buttons, lists, carousels, location cards, bookings, events, rich AI widgets, declarative A2UI dashboards, HTML apps, payments, albums, polls &amp; more.</i>
</p>

```bash
npm i @whiskeysockets/baileys schwamm-builder
```

---

## Changelog

### 1.2.3
- **Added (`A2uiBuilder`):** New `Builder.a2ui()` and `.xA2ui()` inside `Builder.rich()` with 40+ declarative UI components (cards, charts, stats, bars, rings, radar, calendar, timeline, map, receipt, matchup, versus, sliders, choice pickers, flashcards, quizzes, palettes &amp; more)
- **Added (`RichBuilder`):** `.xImg()` (SHA-256 preview + fullscreen tap, comma grid, format presets &amp; custom `WxH` sizes), `.xIcon()` (lag-free `GenAILatexUXPrimitive` with custom `size: 'WxH'`), `.xEntity()`, `.xReel()`, `.xInstagram()`, `.xA2ui()`, and upgraded `.xTabs()` with `img`, `icon`, `label`, and full `a2ui` support
- **Changed (`RichBuilder`):** Automatic syntax highlighting in `.xCode()` (`GenAICodeUXPrimitive`), updated `.xTable()` (`GenATableUXPrimitive`), removed all plural method duplicates (`.xImages`, `.xIcons`, `.xReels`, `.xPosts`, `.xProducts`, `.xSources`, `.xCitations`, `.xSuggestions`) in favor of singular comma-variadic methods, renamed `.xSocial()` → `.xInstagram()`
- **Added (`OtherBuilder`):** `.xEventInvite()`, `.xLocationRequest()`, `.xPhoneRequest()`
- **Fixed (`InteractiveBuilder` / `PaymentBuilder` / `BaseBuilder`):** `contextInfo` forwarding &amp; status quotes across interactive, carousel, booking, and payreview messages; `.xOffer()` + `.xNestedList()` button order &amp; expiration timestamp handling; ISO-8601 timezone formatting for `.xBooking()` (`startDatetime` / `endDatetime`); unified English defaults &amp; error messages
- **Updated (`Readme`):** Dedicated dropdown section for every single builder method

### 1.2.2
- **Added (`RichBuilder`):** `.xTask()`, `.xFile()`, `.xQuiz()`, `autoHeight: true` option for `.xHtml()` / `.xTabs()`, updated Meta AI `contextInfo`
- **Added (`InteractiveBuilder`):** `.xLocationList()`, `.xBooking()`, `.xLocationBtn()`, `.xVoicecall()`, `.xVideocall()`, `.xEvent()`
- **Added (`PaymentBuilder`):** `.xPayreview()`
- **Added (`OtherBuilder`):** `.xAlbum()`, `.xPtv()`, `.xLocation()`, `.xPoll()`, `.xPollResult()`
- **Changed (`RichBuilder`):** Renamed `.xCodeV1()` → `.xCode()` and `.xTableV1()` → `.xTable()`
- **Removed:** `.xReminder()` from `InteractiveBuilder`; `ai` flag from `.xOpts()`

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
- [A2UI Messages](#a2ui-messages)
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
| **Optional dependency** | `sharp` *(used for resizing `.xImg()`, `.xIcon()`, `.xLocationList()` &amp; `.xEventInvite()` thumbnails)* |
| **License** | `MIT` |

Your bot owns the WhatsApp socket. `schwamm-builder` only builds payloads and sends them through that socket.

> [!IMPORTANT]
> Use **one** top-level builder per `.send()`. To combine Rich sections with A2UI widgets in a single message, use `Builder.rich().xA2ui(...)`.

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
| `Builder.rich()` | Unified Meta AI-style rich sections | Images, icons, code, tables, quizzes, tasks, files, reels, posts, products, HTML, tabs &amp; A2UI |
| `Builder.a2ui()` | Declarative A2UI surfaces (standalone or via `Builder.rich().xA2ui()`) | Charts, stats, calendars, timelines, receipts, forms, flashcards &amp; interactive dashboards |
| `Builder.payment()` | Payment requests, orders, products, checkout reviews | Commerce &amp; payment flows |
| `Builder.other()` | Text, media, albums, video notes, locations, requests, event invites, polls | Standard &amp; media messages |

---

## Interactive Messages

Buttons, lists, nested lists, location cards, bookings, events, offers, and carousels.

<details>
<summary><b>Quick Reply Button (<code>.xButton()</code>)</b></summary>

```js
await Builder.interactive()
  .xText('Choose an option')
  .xFooter('My Bot')
  .xButton('Option 1', 'opt_1')
  .xButton('Review', 'opt_review', 'REVIEW')
  .send(sock, jid);
```

Signature: `.xButton(displayText, id?, icon?)`

</details>

<details>
<summary><b>Bulk Quick Reply Buttons (<code>.xButtons()</code>)</b></summary>

```js
await Builder.interactive()
  .xText('Choose an option')
  .xButtons([
    { label: 'Yes', id: 'yes' },
    { label: 'No', id: 'no' },
    { label: 'Maybe', id: 'maybe', icon: 'REVIEW' }
  ])
  .send(sock, jid);
```

</details>

<details>
<summary><b>URL Button (<code>.xUrlButton()</code> / <code>.xUrl()</code>)</b></summary>

```js
await Builder.interactive()
  .xText('Open link')
  .xUrlButton('Visit Website', 'https://example.com', { icon: 'URL', useWebview: false })
  .send(sock, jid);
```

Alias: `.xUrl(displayText, url, { icon?, useWebview? })`

</details>

<details>
<summary><b>Call Button (<code>.xCallButton()</code> / <code>.xCall()</code>)</b></summary>

```js
await Builder.interactive()
  .xText('Need help?')
  .xCallButton('Call Support', '491234567890')
  .send(sock, jid);
```

Alias: `.xCall(displayText, phoneNumber, icon?)`

</details>

<details>
<summary><b>Copy Button (<code>.xCopyButton()</code> / <code>.xCopy()</code>)</b></summary>

```js
await Builder.interactive()
  .xText('Copy promo code')
  .xCopyButton('Copy Code', 'SCHWAMM-V5')
  .send(sock, jid);
```

Alias: `.xCopy(displayText, copyCode, icon?)`

</details>

<details>
<summary><b>Voice Call Button (<code>.xVoicecall()</code>)</b></summary>

```js
await Builder.interactive()
  .xText('Start a WhatsApp voice call')
  .xFooter('My Bot')
  .xVoicecall('Voice Call', 'vc_1')
  .send(sock, jid);
```

</details>

<details>
<summary><b>Video Call Button (<code>.xVideocall()</code>)</b></summary>

```js
await Builder.interactive()
  .xText('Start a WhatsApp video call')
  .xFooter('My Bot')
  .xVideocall('Video Call', 'vidc_1')
  .send(sock, jid);
```

</details>

<details>
<summary><b>Location Button (<code>.xLocationBtn()</code>)</b></summary>

```js
await Builder.interactive()
  .xText('Please share your current location.')
  .xFooter('My Bot')
  .xLocationBtn('Share Location')
  .send(sock, jid);
```

</details>

<details>
<summary><b>Header Image (<code>.xTitle()</code> + <code>.xImage()</code>)</b></summary>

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
      title: 'Section 1',
      rows: [
        { title: 'Option 1', id: 'opt_1', description: 'First item' },
        { title: 'Option 2', id: 'opt_2', description: 'Second item' }
      ]
    }
  ], 'REVIEW')
  .send(sock, jid);
```

Single-section shorthand:

```js
.xListRows('Select', [
  { title: 'Option A', id: 'a', description: 'First option' },
  { title: 'Option B', id: 'b', description: 'Second option' }
], 'Settings', 'REVIEW')
```

</details>

<details>
<summary><b>Nested List (<code>.xNestedList()</code>)</b></summary>

```js
await Builder.interactive()
  .xText('System Settings')
  .xFooter('My Bot')
  .xNestedList('Open Menu', 'Settings')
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

Sends a location-header card with a custom thumbnail banner (`0,0` coordinates by default so WhatsApp renders your image instead of a map) and up to **3** buttons and/or `single_select` lists.

```js
await Builder.interactive()
  .xLocationList({
    title: 'Menu',
    subtitle: 'Location Header Card',
    text: 'Pick a button or open the list.',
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

Sends WhatsApp's native booking confirmation card.

```js
await Builder.interactive()
  .xBooking({
    title: 'Booking Confirmation',
    body: 'Your appointment is confirmed.',
    footer: 'My Bot',
    location: 'Berlin',
    startDatetime: '2026-11-08T09:00:00+01:00',
    endDatetime: '2026-11-08T09:30:00+01:00',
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
| `startDatetime` / `start` | Start datetime (ISO-8601 with timezone, e.g. `'2026-11-08T09:00:00+01:00'`, `Date`, or timestamp) |
| `endDatetime` / `end` | End datetime (ISO-8601 with timezone, e.g. `'2026-11-08T09:30:00+01:00'`, `Date`, or timestamp) |
| `email` | Optional contact email |

</details>

<details>
<summary><b>Event Card (<code>.xEvent()</code>)</b></summary>

Sends a native WhatsApp Event card with RSVP support.

```js
const startTime = Math.floor(Date.now() / 1000) + 3600;

await Builder.interactive()
  .xEvent({
    name: 'Meeting',
    description: 'Event description',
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
<summary><b>Offer (<code>.xOffer()</code>)</b></summary>

```js
await Builder.interactive()
  .xText('Limited Time Offer')
  .xOffer('50% Off', {
    url: 'https://example.com',
    code: 'SAVE50',
    expiration: Date.now() + 86400000
  })
  .xCopyButton('Copy Code', 'SAVE50')
  .send(sock, jid);
```

Can also be combined with `.xNestedList()` — the builder automatically preserves button indices.

</details>

<details>
<summary><b>Carousel (<code>.xCard()</code> / <code>.xCards()</code>)</b></summary>

```js
const img = 'https://example.com/product.jpg';

await Builder.interactive()
  .xText('Carousel')
  .xFooter('My Bot')
  .xCard({
    title: 'Card 1',
    text: 'First card',
    image: img
  })
  .xButton('Buy', 'buy_1', 'REVIEW')
  .xUrlButton('Details', 'https://example.com/1')
  .xCard({
    title: 'Card 2',
    text: 'Second card',
    image: img
  })
  .xList('Options', [{
    title: 'Plan',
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
  .xText('Nested Carousel')
  .xFooter('My Bot')
  .xCard({
    title: 'Card 1',
    text: 'With nested list',
    image: img
  })
  .xNestedList('Options', 'Card Menu')
  .xList('List 1', [{
    title: 'Section 1',
    rows: [
      { title: 'Option A', id: 'nc_1' },
      { title: 'Option B', id: 'nc_2' }
    ]
  }], 'REVIEW')
  .xCard({
    title: 'Card 2',
    text: 'Standard list',
    image: img
  })
  .xList('List 2', [{
    title: 'Section 2',
    rows: [
      { title: 'Option C', id: 'nc_3' }
    ]
  }], 'REVIEW')
  .send(sock, jid);
```

</details>

---

## Rich Messages

Unified Meta AI-style rich sections. All multi-item methods use **singular names** and accept **comma-separated items** (items in one call render side-by-side / together; separate calls stack vertically). Arrays are still accepted too.

<details>
<summary><b>Header (<code>.xHeader()</code>)</b></summary>

```js
await Builder.rich()
  .xHeader('Title')
  .send(sock, jid);
```

</details>

<details>
<summary><b>Body Text (<code>.xBody()</code>)</b></summary>

```js
await Builder.rich()
  .xBody('Markdown **bold**, *italic* & `inline code`')
  .send(sock, jid);
```

</details>

<details>
<summary><b>Tip / Metadata Text (<code>.xTip()</code>)</b></summary>

```js
await Builder.rich()
  .xHeader('Title')
  .xTip('Small muted metadata line inside the message')
  .send(sock, jid);
```

</details>

<details>
<summary><b>Footer Action (<code>.xFooter()</code>)</b></summary>

```js
await Builder.rich()
  .xBody('Message body')
  .xFooter('Open Website', 'https://example.com')
  .send(sock, jid);
```

</details>

<details>
<summary><b>Disclaimer Info (<code>.xInfo()</code>)</b></summary>

```js
await Builder.rich()
  .xBody('Message body')
  .xInfo('Disclaimer shown underneath the entire message')
  .send(sock, jid);
```

</details>

<details>
<summary><b>Label Badge (<code>.xLabel()</code>)</b></summary>

```js
await Builder.rich()
  .xLabel('ONLINE', { bg: '#1B5E20', color: '#FFFFFF' })
  .xLabel('READY', {
    bg: '#1565C0',
    color: '#FFFFFF',
    before: 'Status:',
    after: 'v5'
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
<summary><b>Image / Banner / Grid (<code>.xImg()</code>)</b></summary>

Uploads with encrypted SHA-256 preview + public fullscreen URL so both inline rendering and fullscreen tap work. Pass multiple images with commas for a grid, or pass `format` / `size` / `width`+`height` for custom banners.

```js
await Builder.rich()
  .xImg('https://example.com/pic.jpg')
  .xImg('https://example.com/pic.jpg', { format: 'banner' })
  .xImg('https://example.com/pic.jpg', { format: '1000x350' })
  .xImg('https://example.com/pic1.jpg', 'https://example.com/pic2.jpg')
  .send(sock, jid);
```

| Option | Description |
|---|---|
| `format` / `size` | Presets (`banner`, `wide`, `16:9`, `landscape`, `4:3`, `9:16`, `portrait`, `1:1`, `square`) or custom `WxH` string (e.g. `'1000x350'`, `'100x127'`) |
| `width` / `height` | Explicit pixel dimensions |
| `layout` | `'single'` \| `'grid'` |
| `fit` | `sharp` fit mode (default `'cover'`) |

</details>

<details>
<summary><b>Icon (<code>.xIcon()</code>)</b></summary>

Renders transparent PNG icons via `GenAILatexUXPrimitive` (lag-free, instant load). Supports URLs, local paths, or Buffers, comma-separated icons, and custom `WxH` sizing.

```js
await Builder.rich()
  .xIcon('https://example.com/icon.png', { size: '256x256' })
  .xIcon('https://example.com/a.png', 'https://example.com/b.png', { size: '128x128' })
  .send(sock, jid);
```

| Option | Description |
|---|---|
| `size` / `format` | `WxH` string (e.g. `'256x256'`, `'512x512'`, `'100x127'`) |
| `width` / `height` | Explicit pixel dimensions (default `128`) |
| `fontHeight` | Scale factor (default `83.333333333333`) |
| `padding` | Padding around icon (default `15`) |
| `before` / `after` | Optional text before / after the icon row |

</details>

<details>
<summary><b>Compact Entity (<code>.xEntity()</code>)</b></summary>

```js
await Builder.rich()
  .xEntity({
    title: 'Schwamm Builder',
    subtitle: 'npm package',
    image: 'https://example.com/logo.jpg',
    url: 'https://www.npmjs.com/package/schwamm-builder',
    verified: true
  })
  .send(sock, jid);
```

Pass multiple objects with commas to place them in the same row: `.xEntity(e1, e2)`.

</details>

<details>
<summary><b>Reel (<code>.xReel()</code>)</b></summary>

```js
await Builder.rich()
  .xReel(
    {
      title: 'Reel 1',
      creator: 'schwamm',
      avatar: 'https://example.com/avatar.jpg',
      thumbnail: 'https://example.com/thumb.jpg',
      url: 'https://example.com',
      likes: 1337,
      comments: 42,
      shares: 99,
      views: 10000,
      verified: true
    },
    {
      title: 'Reel 2',
      creator: 'schwamm',
      avatar: 'https://example.com/avatar.jpg',
      thumbnail: 'https://example.com/thumb2.jpg',
      url: 'https://example.com',
      likes: 500,
      verified: true
    }
  )
  .send(sock, jid);
```

Comma = side-by-side horizontal scroll; separate `.xReel()` call = stacked below.

</details>

<details>
<summary><b>Post (<code>.xPost()</code>)</b></summary>

```js
await Builder.rich()
  .xPost({
    title: 'Post Title',
    subtitle: 'Subtitle',
    username: 'schwamm',
    caption: 'Post caption',
    avatarUrl: 'https://example.com/avatar.jpg',
    thumbnailUrl: 'https://example.com/thumb.jpg',
    likes_count: 250,
    comments_count: 18,
    post_url: 'https://example.com',
    source_app: 'INSTAGRAM',
    orientation: 'LANDSCAPE',
    post_type: 'IMAGE',
    is_verified: true
  })
  .send(sock, jid);
```

Pass multiple posts with commas for a carousel: `.xPost(p1, p2)`.

</details>

<details>
<summary><b>Product (<code>.xProduct()</code>)</b></summary>

1 product renders as a single card; 2+ products separated by commas render as a horizontal scroll carousel.

```js
await Builder.rich()
  .xProduct(
    {
      title: 'Product 1',
      brand: 'Brand',
      price: '€ 49,99',
      salePrice: '€ 29,99',
      productUrl: 'https://example.com',
      imageUrl: 'https://example.com/product1.jpg'
    },
    {
      title: 'Product 2',
      brand: 'Brand',
      price: '€ 99,99',
      salePrice: '€ 69,99',
      productUrl: 'https://example.com',
      imageUrl: 'https://example.com/product2.jpg'
    }
  )
  .send(sock, jid);
```

</details>

<details>
<summary><b>Instagram Profile (<code>.xInstagram()</code>)</b></summary>

Renders a live Instagram profile lookup entity (`IG_PROFILE`).

```js
await Builder.rich()
  .xInstagram({
    username: 'schwamm',
    name: 'Schwamm',
    label: 'Open @schwamm on Instagram',
    image: 'https://example.com/avatar.jpg',
    verified: true
  })
  .send(sock, jid);
```

| Option | Description |
|---|---|
| `username` | Instagram handle (without `@`) |
| `name` | Fallback display name if account is not fetched live |
| `label` | Clickable text in the message |
| `image` | Fallback avatar URL or Buffer |
| `verified` | Verified badge (default `true`) |
| `heading` | `false` for normal text size instead of `#` heading |

</details>

<details>
<summary><b>Task (<code>.xTask()</code>)</b></summary>

```js
await Builder.rich()
  .xTask('Daily Backup', 'Daily at 18:00')
  .send(sock, jid);
```

Object form (`taskId` defaults to a generated UUID):

```js
.xTask({
  title: 'Server Check',
  subtitle: 'Hourly',
  taskId: 'custom-id'
})
```

</details>

<details>
<summary><b>File (<code>.xFile()</code>)</b></summary>

Uploads a Buffer, UTF-8 string, local file path, or URL and renders a rich file card.

```js
await Builder.rich()
  .xFile(Buffer.from('Status: OK\n', 'utf8'), {
    title: 'report.txt',
    fileName: 'report.txt',
    extension: 'txt',
    mimetype: 'text/plain',
    pageCount: 1
  })
  .send(sock, jid);
```

</details>

<details>
<summary><b>Quiz (<code>.xQuiz()</code>)</b></summary>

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
        explanation: '2 + 2 = 4'
      }
    ]
  })
  .send(sock, jid);
```

</details>

<details>
<summary><b>Link (<code>.xLink()</code>)</b></summary>

```js
await Builder.rich()
  .xLink('Open Website', 'https://example.com')
  .send(sock, jid);
```

</details>

<details>
<summary><b>Copy (<code>.xCopy()</code>)</b></summary>

```js
await Builder.rich()
  .xCopy('SCHWAMM-V5')
  .send(sock, jid);
```

</details>

<details>
<summary><b>Scroll Text (<code>.xScrollText()</code>)</b></summary>

```js
await Builder.rich()
  .xScrollText(
    { text: 'Card 1\nLine 1\nLine 2', isHeading: true },
    { text: 'Card 2\nLine 1\nLine 2', isHeading: true },
    { text: 'Card 3\nLine 1\nLine 2', isHeading: true }
  )
  .send(sock, jid);
```

</details>

<details>
<summary><b>Table (<code>.xTable()</code>)</b></summary>

Uses `GenATableUXPrimitive`.

```js
await Builder.rich()
  .xTable('Table', [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9']
  ], { isHeading: true })
  .send(sock, jid);
```

</details>

<details>
<summary><b>Code Block (<code>.xCode()</code>)</b></summary>

Uses `GenAICodeUXPrimitive` with automatic syntax highlighting (`javascript`, `typescript`, `python`, `go`, `java`, `c`, `cpp`, `rust`, `bash`, etc.).

```js
await Builder.rich()
  .xCode('const x = 42;\nconsole.log("Hello", x);', 'javascript')
  .send(sock, jid);
```

</details>

<details>
<summary><b>Source (<code>.xSource()</code>)</b></summary>

```js
await Builder.rich()
  .xBody('Sources')
  .xSource(
    {
      name: 'schwamm-builder',
      url: 'https://www.npmjs.com/package/schwamm-builder',
      subtitle: 'npm',
      favicon: 'https://example.com/icon.jpg'
    },
    {
      name: 'Example',
      url: 'https://example.com',
      subtitle: 'Web',
      favicon: 'https://example.com/icon.jpg'
    }
  )
  .send(sock, jid);
```

</details>

<details>
<summary><b>Citation (<code>.xCitation()</code>)</b></summary>

```js
await Builder.rich()
  .xBody('Citations')
  .xCitation(
    { title: 'Schwamm Builder', url: 'https://www.npmjs.com/package/schwamm-builder', snippet: 'npm' },
    { title: 'Example Docs', url: 'https://example.com', snippet: 'Docs' }
  )
  .send(sock, jid);
```

</details>

<details>
<summary><b>Suggestion Pills (<code>.xSuggestion()</code>)</b></summary>

```js
await Builder.rich()
  .xBody('Suggestions')
  .xSuggestion('Option 1', 'Option 2', 'Option 3')
  .send(sock, jid);
```

</details>

<details>
<summary><b>Action Row (<code>.xActionRow()</code>)</b></summary>

```js
await Builder.rich()
  .xActionRow('Quick Actions', [
    { label: 'Action 1', toast: 'Action 1 clicked' },
    { label: 'Action 2', toast: 'Action 2 clicked' }
  ])
  .send(sock, jid);
```

</details>

<details>
<summary><b>Action Carousel (<code>.xActionCarousel()</code>)</b></summary>

```js
await Builder.rich()
  .xActionCarousel([
    { title: 'Card 1', ctas: [{ label: 'Item 1', toast: 'Item 1' }] },
    { title: 'Card 2', ctas: [{ label: 'Item 2', toast: 'Item 2' }] }
  ])
  .send(sock, jid);
```

</details>

<details>
<summary><b>HTML &amp; Sounds (<code>.xHtml()</code>)</b></summary>

```js
await Builder.rich()
  .xHtml('<div style="padding:12px"><h3>Hello</h3></div>', {
    autoHeight: true,
    sound: './sounds/beep.mp3',
    volume: 1,
    loop: false,
    autoplay: false
  })
  .send(sock, jid);
```

Multiple named sounds (call `play('win')` / `play('lose')` inside HTML):

```js
.xHtml('<button onclick="play(\'win\')">Win</button>', {
  autoHeight: true,
  sounds: {
    win: './sounds/win.mp3',
    lose: './sounds/lose.mp3'
  }
})
```

| Option | Description |
|---|---|
| `autoHeight` | Injects `window.AndroidBridge.updateSize(h)` resize/mutation observer |
| `sound` | Single local audio file → ID `default` |
| `sounds` | Map of ID → local audio file path |
| `volume` | Gain (default `1`) |
| `loop` | Loop playback (default `false`) |
| `autoplay` | `true` or sound ID string |

</details>

<details>
<summary><b>Embedded Tabs (<code>.xTabs()</code>)</b></summary>

Accepts comma-separated tab objects or an array. Supports `text`, `img`, `icon`, `label`, `table`, `code`, `a2ui`, `html`, and multi-section `sections: [...]` tabs.

```js
await Builder.rich()
  .xHeader('Tabs')
  .xTabs(
    { name: 'Text', type: 'text', content: '# Tab 1\nMarkdown text' },
    { name: 'Img', type: 'img', format: '1000x350', content: 'https://example.com/pic.jpg' },
    { name: 'Icon', type: 'icon', size: '256x256', content: 'https://example.com/icon.png' },
    { name: 'Label', type: 'label', content: 'ONLINE', bg: '#1B5E20', color: '#FFFFFF', before: 'Status: ' },
    { name: 'Table', type: 'table', title: 'Data', content: [['A', 'B'], ['1', '2']] },
    { name: 'Code', type: 'code', language: 'javascript', content: 'console.log("ok");' },
    {
      name: 'A2UI',
      type: 'a2ui',
      content: (ui) => ui
        .xPalette('teal')
        .xStats({ label: 'Runs', value: '42' }, { label: 'Uptime', value: '99%' })
        .xChart({ kind: 'line', labels: ['Mon', 'Tue', 'Wed'], series: [{ name: 'Data', values: [3, 8, 6] }] })
    },
    { name: 'HTML', type: 'html', options: { autoHeight: true }, content: '<div style="padding:12px">HTML</div>' }
  )
  .send(sock, jid);
```

Multi-section tab:

```js
{
  name: 'Mix',
  sections: [
    { type: 'img', format: '1000x350', content: 'https://example.com/pic.jpg' },
    { type: 'label', content: 'ONLINE', bg: '#1B5E20', color: '#FFFFFF' },
    { type: 'a2ui', content: (ui) => ui.xStats({ label: 'Runs', value: '42' }) }
  ]
}
```

</details>

<details>
<summary><b>Embed A2UI inside Rich (<code>.xA2ui()</code>)</b></summary>

Mix any A2UI widgets directly with Rich headers, images, icons, code blocks, and footers in a single message.

```js
await Builder.rich()
  .xHeader('Dashboard')
  .xImg('https://example.com/banner.jpg', { format: '1000x350' })
  .xA2ui((ui) => ui
    .xPalette('teal')
    .xStats({ label: 'Commands', value: '42' }, { label: 'Uptime', value: '99%' })
    .xProgress('Memory', 72, 100)
  )
  .xCode('const x = 1;\nconsole.log(x);', 'javascript')
  .xFooter('Open Link', 'https://example.com')
  .send(sock, jid);
```

</details>

---

## A2UI Messages

Declarative UI surfaces (`GenAIDeclarativeUIPrimitive`). Every method works standalone via `Builder.a2ui()...send(sock, jid)`, inside `Builder.rich().xA2ui(...)`, and inside `.xTabs({ type: 'a2ui', content: (ui) => ... })`. Catalog routing (`v1` / `v4` / `v5`) and standalone card anchors are handled automatically.

<details>
<summary><b>Title (<code>.xTitle()</code>)</b></summary>

```js
await Builder.a2ui()
  .xTitle('Server')
  .xProgress('CPU', 50, 100)
  .send(sock, jid);
```

</details>

<details>
<summary><b>Header (<code>.xHeader()</code>)</b></summary>

```js
await Builder.a2ui()
  .xHeader('Header', 'Subtitle')
  .xText('Overview')
  .send(sock, jid);
```

</details>

<details>
<summary><b>Text (<code>.xText()</code>)</b></summary>

```js
await Builder.a2ui()
  .xText('Heading', { variant: 'h2' })
  .xText('Body text')
  .send(sock, jid);
```

</details>

<details>
<summary><b>Card (<code>.xCard()</code>)</b></summary>

```js
await Builder.a2ui()
  .xCard('Card Title', 'Card text')
  .send(sock, jid);
```

Nested builder callback:

```js
.xCard((c) => c
  .xText('Title', { variant: 'h2' })
  .xButton('Send', 'hello')
)
```

</details>

<details>
<summary><b>Hero Metric (<code>.xHero()</code>)</b></summary>

```js
await Builder.a2ui()
  .xHero('99', 'Uptime', '%')
  .send(sock, jid);
```

</details>

<details>
<summary><b>Section (<code>.xSection()</code>)</b></summary>

```js
await Builder.a2ui()
  .xSection('Section', ['Item 1', 'Item 2'])
  .send(sock, jid);
```

</details>

<details>
<summary><b>Row (<code>.xRow()</code>)</b></summary>

```js
await Builder.a2ui()
  .xTitle('Row')
  .xRow('Left', 'Right', { justify: 'spaceBetween', align: 'center' })
  .send(sock, jid);
```

</details>

<details>
<summary><b>Divider (<code>.xDivider()</code>)</b></summary>

```js
await Builder.a2ui()
  .xText('Top')
  .xDivider()
  .xText('Bottom')
  .send(sock, jid);
```

</details>

<details>
<summary><b>Callout (<code>.xCallout()</code>)</b></summary>

```js
await Builder.a2ui()
  .xCallout('Callout text', 'positive')
  .send(sock, jid);
```

</details>

<details>
<summary><b>Footer (<code>.xFooter()</code>)</b></summary>

```js
await Builder.a2ui()
  .xHeader('Title')
  .xFooter('Footer note')
  .send(sock, jid);
```

</details>

<details>
<summary><b>Icon (<code>.xIcon()</code>)</b></summary>

```js
await Builder.a2ui()
  .xIcon('star')
  .send(sock, jid);
```

</details>

<details>
<summary><b>Progress Bar (<code>.xProgress()</code>)</b></summary>

```js
await Builder.a2ui()
  .xProgress('Progress', 72, 100)
  .send(sock, jid);
```

</details>

<details>
<summary><b>List (<code>.xList()</code>)</b></summary>

```js
await Builder.a2ui()
  .xList(
    { title: 'Item 1', caption: 'Caption 1' },
    { title: 'Item 2', caption: 'Caption 2' }
  )
  .send(sock, jid);
```

</details>

<details>
<summary><b>Tabs (<code>.xTabs()</code>)</b></summary>

```js
await Builder.a2ui()
  .xTabs(
    { title: 'Tab 1', text: 'Content 1' },
    { title: 'Tab 2', text: 'Content 2' }
  )
  .send(sock, jid);
```

</details>

<details>
<summary><b>Message Card (<code>.xMessage()</code>)</b></summary>

```js
await Builder.a2ui()
  .xMessage({
    sender: 'Sender',
    subject: 'Subject',
    body: 'Message body'
  })
  .send(sock, jid);
```

</details>

<details>
<summary><b>Receipt (<code>.xReceipt()</code>)</b></summary>

```js
await Builder.a2ui()
  .xReceipt(
    { label: 'Item 1', amount: '2.00', kind: 'item' },
    { label: 'Item 2', amount: '3.00', kind: 'item' },
    { label: 'Total', amount: '5.00', kind: 'total' }
  )
  .send(sock, jid);
```

</details>

<details>
<summary><b>Pick Card (<code>.xPick()</code>)</b></summary>

```js
await Builder.a2ui()
  .xPick({
    title: 'Item 1',
    caption: 'Caption',
    reason: 'Description'
  })
  .send(sock, jid);
```

</details>

<details>
<summary><b>Stats Grid (<code>.xStats()</code>)</b></summary>

```js
await Builder.a2ui()
  .xStats(
    { label: 'Runs', value: '42' },
    { label: 'Success', value: '98%' }
  )
  .send(sock, jid);
```

</details>

<details>
<summary><b>Bars (<code>.xBars()</code>)</b></summary>

```js
await Builder.a2ui()
  .xBars(
    { label: 'Alpha', value: 8, max: 10 },
    { label: 'Beta', value: 5, max: 10 }
  )
  .send(sock, jid);
```

</details>

<details>
<summary><b>Rings (<code>.xRings()</code>)</b></summary>

```js
await Builder.a2ui()
  .xRings(
    { label: 'Read', value: 6, max: 10 },
    { label: 'Write', value: 8, max: 10 }
  )
  .send(sock, jid);
```

</details>

<details>
<summary><b>Scale (<code>.xScale()</code>)</b></summary>

```js
await Builder.a2ui()
  .xScale({
    label: 'Level',
    value: 65,
    min: 0,
    zones: [
      { label: 'Low', to: 40 },
      { label: 'Mid', to: 70 },
      { label: 'High', to: 100 }
    ],
    style: 'mono'
  })
  .send(sock, jid);
```

</details>

<details>
<summary><b>Breakdown (<code>.xBreakdown()</code>)</b></summary>

```js
await Builder.a2ui()
  .xBreakdown(
    { label: 'Work', value: 65 },
    { label: 'Rest', value: 35 }
  )
  .send(sock, jid);
```

</details>

<details>
<summary><b>Chart (<code>.xChart()</code>)</b></summary>

```js
await Builder.a2ui()
  .xChart({
    kind: 'line',
    labels: ['Mon', 'Tue', 'Wed'],
    series: [{ name: 'Tasks', values: [3, 8, 6] }]
  })
  .send(sock, jid);
```

</details>

<details>
<summary><b>Radar Chart (<code>.xRadar()</code>)</b></summary>

```js
await Builder.a2ui()
  .xRadar({
    axes: ['Speed', 'Power', 'Range'],
    series: [{ name: 'Alpha', values: [8, 6, 9] }],
    max: 10
  })
  .send(sock, jid);
```

</details>

<details>
<summary><b>Table (<code>.xTable()</code>)</b></summary>

```js
await Builder.a2ui()
  .xTable(['Plan', 'Seats'], [
    ['Basic', '1'],
    ['Team', '5']
  ])
  .send(sock, jid);
```

</details>

<details>
<summary><b>Ranges (<code>.xRanges()</code>)</b></summary>

```js
await Builder.a2ui()
  .xRanges(
    { label: 'Monday', low: 8, high: 16, current: 12 },
    { label: 'Tuesday', low: 10, high: 20, current: 14 },
    { unit: '°C', style: 'temperature' }
  )
  .send(sock, jid);
```

</details>

<details>
<summary><b>Ranking (<code>.xRanking()</code>)</b></summary>

```js
await Builder.a2ui()
  .xRanking(
    { label: 'Alpha', value: 95, text: '95' },
    { label: 'Beta', value: 80, text: '80' },
    { max: 100 }
  )
  .send(sock, jid);
```

</details>

<details>
<summary><b>Matchup (<code>.xMatchup()</code>)</b></summary>

```js
await Builder.a2ui()
  .xMatchup({
    left: { name: 'Blue', value: '3' },
    right: { name: 'Green', value: '2' },
    status: 'Final'
  })
  .send(sock, jid);
```

</details>

<details>
<summary><b>Versus Comparison (<code>.xVersus()</code>)</b></summary>

```js
await Builder.a2ui()
  .xVersus({
    left: 'Blue',
    right: 'Green',
    rows: [
      { label: 'Points', left: '8', right: '6', leftValue: 8, rightValue: 6, winner: 'left' }
    ]
  })
  .send(sock, jid);
```

</details>

<details>
<summary><b>Timeline (<code>.xTimeline()</code>)</b></summary>

```js
await Builder.a2ui()
  .xTimeline(
    { title: 'Started', time: '09:00', state: 'done' },
    { title: 'Running', time: '10:00', state: 'current' },
    { title: 'Finish', time: '11:00', state: 'upcoming' }
  )
  .send(sock, jid);
```

</details>

<details>
<summary><b>Journey (<code>.xJourney()</code>)</b></summary>

```js
await Builder.a2ui()
  .xJourney({
    mode: 'train',
    from: { code: 'BER', time: '08:15' },
    to: { code: 'HAM', time: '10:15' }
  })
  .send(sock, jid);
```

</details>

<details>
<summary><b>Sleep Stages (<code>.xSleepStages()</code>)</b></summary>

```js
await Builder.a2ui()
  .xSleepStages({
    start: '22:00',
    end: '23:00',
    stages: [
      { stage: 'light', minutes: 20 },
      { stage: 'deep', minutes: 30 },
      { stage: 'rem', minutes: 10 }
    ]
  })
  .send(sock, jid);
```

</details>

<details>
<summary><b>Calendar (<code>.xCalendar()</code>)</b></summary>

```js
await Builder.a2ui()
  .xCalendar({
    year: 2026,
    month: 12,
    today: 24,
    firstDay: 'monday',
    days: [{ day: 24, dots: 1, highlighted: true }]
  })
  .send(sock, jid);
```

</details>

<details>
<summary><b>Map (<code>.xMap()</code>)</b></summary>

```js
await Builder.a2ui()
  .xMap({ name: 'Berlin', latitude: 52.52, longitude: 13.405 })
  .send(sock, jid);
```

</details>

<details>
<summary><b>Drawing (<code>.xDrawing()</code>)</b></summary>

```js
await Builder.a2ui()
  .xDrawing({
    width: 240,
    height: 120,
    description: 'Shapes',
    shapes: [
      { type: 'rect', x: 20, y: 20, w: 80, h: 80, fill: 'blue' },
      { type: 'circle', cx: 170, cy: 60, r: 36, fill: 'green' }
    ]
  })
  .send(sock, jid);
```

</details>

<details>
<summary><b>Diagram (<code>.xDiagram()</code>)</b></summary>

```js
await Builder.a2ui()
  .xDiagram({
    source: 'pie\n"Blue" : 60\n"Green" : 40',
    description: 'Chart',
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120"><rect x="20" y="35" width="120" height="50" fill="#2563eb"/><rect x="140" y="35" width="80" height="50" fill="#059669"/></svg>'
  })
  .send(sock, jid);
```

</details>

<details>
<summary><b>Button (<code>.xButton()</code>)</b></summary>

```js
await Builder.a2ui()
  .xCard((c) => c
    .xText('Title', { variant: 'h2' })
    .xChoicePicker({
      label: 'Option',
      key: 'mode',
      options: [
        { label: 'Option 1', value: 'opt1' },
        { label: 'Option 2', value: 'opt2' }
      ]
    })
    .xButton('Send', { '@call': 'formatString', args: { value: '${/mode}' } })
  )
  .send(sock, jid);
```

</details>

<details>
<summary><b>Choice Picker (<code>.xChoicePicker()</code>)</b></summary>

```js
await Builder.a2ui()
  .xChoicePicker({
    label: 'Mode',
    options: [
      { label: 'Option 1', value: 'opt1' },
      { label: 'Option 2', value: 'opt2' }
    ]
  })
  .send(sock, jid);
```

</details>

<details>
<summary><b>CheckBox (<code>.xCheckBox()</code>)</b></summary>

```js
await Builder.a2ui()
  .xCheckBox('Show details', { checked: true, revealText: 'Details are visible' })
  .send(sock, jid);
```

</details>

<details>
<summary><b>Text Field (<code>.xTextField()</code>)</b></summary>

```js
await Builder.a2ui()
  .xTextField({ label: 'Quantity', value: 42, variant: 'number' })
  .send(sock, jid);
```

</details>

<details>
<summary><b>Slider (<code>.xSlider()</code>)</b></summary>

```js
await Builder.a2ui()
  .xSlider({ label: 'Level', value: 60, min: 0, max: 100, steps: 10 })
  .send(sock, jid);
```

</details>

<details>
<summary><b>Stepper (<code>.xStepper()</code>)</b></summary>

```js
await Builder.a2ui()
  .xStepper({ label: 'Pieces', value: 3, min: 0, max: 10, step: 1 })
  .send(sock, jid);
```

</details>

<details>
<summary><b>Checklist (<code>.xChecklist()</code>)</b></summary>

```js
await Builder.a2ui()
  .xChecklist(
    { label: 'Item 1', checked: true },
    { label: 'Item 2', checked: false }
  )
  .send(sock, jid);
```

</details>

<details>
<summary><b>Flashcard (<code>.xFlashcard()</code>)</b></summary>

```js
await Builder.a2ui()
  .xFlashcard('Front', 'Back')
  .send(sock, jid);
```

</details>

<details>
<summary><b>Quiz Question (<code>.xQuiz()</code>)</b></summary>

```js
await Builder.a2ui()
  .xQuiz({
    question: '2 + 2 = ?',
    options: [
      { label: '3', value: '3' },
      { label: '4', value: '4' }
    ],
    answer: '4',
    explanation: '2 + 2 = 4'
  })
  .send(sock, jid);
```

</details>

<details>
<summary><b>Color Palette (<code>.xPalette()</code>)</b></summary>

```js
await Builder.a2ui()
  .xPalette('teal')
  .xProgress('Teal Theme', 70, 100)
  .send(sock, jid);
```

</details>

<details>
<summary><b>Custom Data Model / Surface (<code>.xModel()</code> / <code>.xCatalog()</code> / <code>.xComponent()</code> / <code>.xSurface()</code>)</b></summary>

```js
await Builder.a2ui()
  .xCatalog(5)
  .xModel({ who: 'World' })
  .xText({ '@call': 'formatString', args: { value: 'Hello ${/who}' } })
  .send(sock, jid);
```

</details>

---

## Payment Messages

<details>
<summary><b>Request Payment (<code>.xRequest()</code>)</b></summary>

```js
await Builder.payment()
  .xRequest({
    amount: 25,
    currency: 'EUR',
    text: 'Payment Request',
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
    text: 'Order confirmation',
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
    title: 'Product',
    description: 'Description',
    amount: 9.99,
    currency: 'EUR',
    image: 'https://example.com/product.png',
    productId: 'sku-100',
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
    title: 'Review Order',
    text: 'Confirm the items below.',
    footer: 'My Shop',
    currency: 'EUR',
    items: [
      { name: 'Item 1', price: 19.99, quantity: 1 },
      { name: 'Item 2', price: 4.99, quantity: 2 }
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
  .xImage('https://example.com/pic.jpg', 'Caption')
  .send(sock, jid);
```

</details>

<details>
<summary><b>Video (<code>.xVideo()</code>)</b></summary>

```js
await Builder.other()
  .xVideo('https://example.com/video.mp4', 'Caption')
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
    { image: 'https://example.com/photo1.jpg', caption: 'Photo 1' },
    { image: 'https://example.com/photo2.png', caption: 'Photo 2' },
    { video: 'https://example.com/clip.mp4', caption: 'Clip' }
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
    address: 'Alexanderplatz'
  })
  .send(sock, jid);
```

</details>

<details>
<summary><b>Location Request (<code>.xLocationRequest()</code>)</b></summary>

Sends a native `requestLocationMessage` prompt.

```js
await Builder.other()
  .xLocationRequest()
  .send(sock, jid);
```

</details>

<details>
<summary><b>Phone Number Request (<code>.xPhoneRequest()</code>)</b></summary>

Sends a native `requestPhoneNumberMessage` prompt.

```js
await Builder.other()
  .xPhoneRequest()
  .send(sock, jid);
```

</details>

<details>
<summary><b>Event Invite (<code>.xEventInvite()</code>)</b></summary>

Sends a native `eventInviteMessage` with optional start/end times and cover thumbnail.

```js
await Builder.other()
  .xEventInvite({
    name: 'Event',
    description: 'Event Invite',
    location: 'Berlin',
    startTime: Date.now() + 3600000,
    endTime: Date.now() + 7200000,
    image: 'https://example.com/cover.jpg'
  })
  .send(sock, jid);
```

| Option | Description |
|---|---|
| `name` | Event title |
| `description` | Event description |
| `location` | Location label |
| `startTime` / `endTime` | Unix seconds, ms timestamp, `Date`, or ISO string |
| `image` / `thumbnail` | Cover image URL, path, or Buffer |

</details>

<details>
<summary><b>Poll (<code>.xPoll()</code>)</b></summary>

```js
await Builder.other()
  .xPoll('Poll Title', ['Option 1', 'Option 2', 'Option 3'], { selectableCount: 1 })
  .send(sock, jid);
```

</details>

<details>
<summary><b>Poll Result (<code>.xPollResult()</code>)</b></summary>

```js
await Builder.other()
  .xPollResult('Poll Result', [
    { name: 'Option 1', count: 99 },
    { name: 'Option 2', count: 12 }
  ])
  .send(sock, jid);
```

</details>

---

## Global Flags (`xOpts`)

`.xOpts({...})` works across **all** builders (`interactive`, `rich`, `a2ui`, `payment`, `other`).

<details>
<summary><b>All Options (<code>.xOpts()</code>)</b></summary>

```js
.xOpts({
  secure: true,
  forward: true,
  forwardedCount: 271,
  status: true,
  // status: 'order',
  // status: { type: 'order', text: 'Hi', itemCount: 1, amount: 10, currency: 'EUR' },
  // status: { type: 'product', title: 'Item', price: 9.99, currency: 'EUR' },
  // status: { type: 'stickerpack', text: 'My Pack' },
  // status: { type: 'image' | 'video' | 'sticker' | 'text' },
  // status: { type: 'video', text: 'Clip', duration: 12 },
  bypassDownloadBtn: true, // currently unavailable
  bypassDownloadBtnV2: true, // currently unavailable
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
| `status` | `true` \| type string \| `{ type, text, message, itemCount, amount, currency, title, price, duration }` |
| `bypassDownloadBtn` | *(Currently unavailable)* **V1** — rich inline option |
| `bypassDownloadBtnV2` | *(Currently unavailable)* **V2** — periodic rich inline option |
| `bypassDownloadInterval` | Delay in ms between V2 attempts (default `2000`) |
| `bypassDownloadMax` | Max V2 attempts (`0` = unlimited) |
| `deleteForMe` | After send, delete for sender only (others still see it) |

</details>

<details>
<summary><b>Status Quote</b></summary>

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
<summary><b>Bypass Download (Rich — Currently Unavailable)</b></summary>

> [!WARNING]
> **Currently unavailable:** `bypassDownloadBtn` and `bypassDownloadBtnV2` are currently not working on recent WhatsApp clients.

**V1**

```js
await Builder.rich()
  .xHeader('Inline Rich')
  .xBody('Message body')
  .xOpts({ bypassDownloadBtn: true })
  .send(sock, jid);
```

**V2**

```js
await Builder.rich()
  .xHeader('Inline Rich')
  .xBody('Message body')
  .xOpts({
    bypassDownloadBtnV2: true,
    bypassDownloadInterval: 2000,
    bypassDownloadMax: 0
  })
  .send(sock, jid);
```

</details>

<details>
<summary><b>Delete For Me Only</b></summary>

```js
await Builder.other()
  .xText('Hidden on my device')
  .xOpts({ deleteForMe: true })
  .send(sock, jid);
```

</details>

<details>
<summary><b>Combined Flags</b></summary>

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
