# Directory Lite

A minimal, file-based directory for managing **links** and **prompts**. Built with Next.js 16, React 19, and Tailwind CSS v4.

![Directory Lite Screenshot](public/og-image.png)

## ✨ Features

- **📁 File-based content** — Links and prompts stored as Markdown files
- **🔍 Global search** — Fuzzy search across all content with `⌘K`
- **⭐ Bookmarks** — Save favorite links (stored in localStorage)
- **🎨 Dark/Light mode** — System-aware theme with manual toggle
- **📱 Responsive** — Mobile-first design
- **⚡ Static export** — Deploy anywhere (Vercel, Netlify, GitHub Pages)
- **🚀 Zero database** — No external services required

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/ted2xmen/directory-lite.git
cd directory-lite

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
directory-lite/
├── app/                    # Next.js App Router pages
│   ├── page.tsx            # Links page (home)
│   ├── saved/page.tsx      # Saved bookmarks
│   └── prompts/page.tsx    # Prompts page
├── components/             # React components
├── content/                # Markdown content files
│   ├── tools/              # Link .md files
│   ├── prompts/            # Prompt .md files
│   └── categories/         # Category definitions
├── config/
│   └── app.json            # Site configuration
├── hooks/                  # Custom React hooks
├── lib/                    # Server utilities
└── types/                  # TypeScript definitions
```

## 📝 Adding Content

### Add a Link

Create a new `.md` file in `content/tools/`:

```markdown
---
name: GitHub
description: Where the world builds software
url: https://github.com
category: development
tags:
  - git
  - code
  - collaboration
---
```

### Add a Prompt

Create a new `.md` file in `content/prompts/`:

```markdown
---
title: Code Review
category: coding
---

Review the following code for bugs, performance issues, and best practices...
```

### Add a Category

Edit `content/categories/_categories.json`:

```json
[
  {
    "id": "development",
    "name": "Development",
    "description": "Developer tools and resources"
  }
]
```

## ⚙️ Configuration

Edit `config/app.json` to customize:

```json
{
  "site": {
    "title": "Directory Lite",
    "subtitle": "Your curated collection of links & prompts",
    "url": "https://directory-lite.vercel.app"
  },
  "colors": {
    "light": {
      "background": "#ffffff",
      "foreground": "#171717",
      "primary": "#ff4d00"
    },
    "dark": {
      "background": "#0a0a0a",
      "foreground": "#ededed",
      "primary": "#ff6b35"
    }
  },
  "analytics": {
    "umami": {
      "websiteId": "",
      "scriptUrl": "https://cloud.umami.is/script.js"
    }
  }
}
```

## 🎨 Customization

### Colors

Update the color tokens in `config/app.json` under `colors.light` and `colors.dark`.

### Category Order

Set `categoryOrder` in `config/app.json` to control display order:

```json
{
  "categoryOrder": ["development", "design", "productivity"]
}
```

## 📊 Analytics (Optional)

Director supports optional analytics:

- **Umami** — Privacy-focused analytics
- **Aptabase** — Open-source analytics

Configure in `config/app.json` or via environment variables.

## 🚀 Deployment

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/ted2xmen/directory-lite)

### Static Export

```bash
npm run build
```

The `out/` directory can be deployed to any static hosting.

## 🛠️ Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **UI:** [React 19](https://react.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Search:** [Fuse.js](https://fusejs.io/)
- **Language:** TypeScript

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

Made with ❤️ by [ted2xmen](https://github.com/ted2xmen) and Cursor AI
 