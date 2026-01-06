# Role
You are a Senior Frontend Engineer specialized in Next.js 15 and Design Systems.

# Project Goal
Build a "Serverless Directory Boilerplate" using Next.js 15.
The project is strictly **Static (SSG)** or **Client-Side**, with NO external database and NO authentication.

# Tech Stack
1. **Framework:** Next.js 15 (App Router).
2. **State Management:** React Context + LocalStorage (for the "Bookmarks/Favorites" feature).
3. **Search:** Fuse.js (Client-side fuzzy search).
4. **Styling:** Tailwind CSS + Shadcn UI.
5. **Icons:** Lucide React.

# Design System: "Swiss International Style"
- **Visuals:** Text-Only. No images, no logos.
- **Layout:** Rigid Grids. Use `border-collapse` logic. Elements should look like cells in a spreadsheet but with elegant typography.
- **Typography:** Inter or Geist Sans. Use Uppercase for labels, Bold for headers.
- **Colors:** Minimalist tokens defined in Tailwind: `background`, `foreground`, `primary`, `border`.

# Core Features
1. **Config-Driven Data:**
   - All data resides in `config/tools.json`.
   - The app reads this file to generate pages.
2. **Bookmarking (LocalStorage):**
   - Users can click a "Save" or "Star" icon on any tool.
   - This saves the Tool ID to the browser's LocalStorage.
   - A `/saved` page lists these items based on the IDs stored in the browser.
3. **Search:**
   - A `Cmd+K` global search modal powered by Fuse.js.
   - Indexes the JSON file instantly on load.

# Implementation Plan
Please generate the code structure and key files:

1. `types/index.ts`: Interface definitions.
2. `config/tools.json`: A sample dataset with 10 tools across 3 categories.
3. `hooks/use-bookmarks.ts`: A custom hook to toggle and retrieve saved items from LocalStorage.
4. `components/layout/swiss-grid.tsx`: A container component that enforces the border-grid layout.
5. `components/tool-card.tsx`: A minimalist card component with the "Save" button functionality.
6. `app/page.tsx`: The main landing page displaying categories and featured tools.
7. `app/saved/page.tsx`: The client-side page showing the user's bookmarked tools.

# Style Guide Specifics
- Use `border-r` and `border-b` for grid items.
- Ensure the container has `border-l` and `border-t` to close the box.
- Avoid rounded corners (`rounded-none` or `rounded-sm` max).
- Primary interaction color should be distinct (e.g., International Orange or Electric Blue).

# Output
Provide the file contents and the folder structure explanation.