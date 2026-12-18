# mylcin.vercel.app

My personal site and blog, in a quiet terminal style, with a shell built in:
press <kbd>⌘K</kbd> (or <kbd>Ctrl K</kbd>) and the same site can be browsed
with `ls`, `cd` and `cat`.

**[mylcin.vercel.app →](https://mylcin.vercel.app)**

- English and Turkish, light and dark
- Every page static; posts written in MDX
- A console that mirrors the URL, with tab completion and history
- Motion that steps aside for `prefers-reduced-motion`

Built with Next.js 16, React 19, TypeScript and Tailwind CSS 4, and deployed on
Vercel.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

`npm run build` makes the production build, `npm test` runs the unit tests
and `npm run lint` the linter. Set `NEXT_PUBLIC_SITE_URL` for canonical URLs
on a custom domain; on Vercel the production domain is used.

## Editing content

Everything the site says lives in `content/`; adding a project, a post or a
job never touches the UI code.

| What                              | Where                                |
| --------------------------------- | ------------------------------------ |
| Name, bio, socials                | `content/profile.ts`                 |
| Projects, oldest first            | `content/projects.ts`                |
| Experience, skills, education     | `content/resume.ts`                  |
| Blog posts                        | `content/blog/<slug>/<locale>.mdx`   |
| Project screenshots               | `public/work/`                       |
| Interface text (buttons, console) | `src/i18n/dictionaries/{en,tr}.ts`   |

Translated fields look like `{ en: '…', tr: '…' }`; anything left
untranslated falls back to English. A post's translation goes next to it
(`content/blog/<slug>/tr.mdx`), and a post without one shows in the other
language marked as the original.

## License

The code is under the [MIT License](LICENSE). The writing and pictures in
`content/` and `public/work/` are mine and not covered by it: see
[content/LICENSE.md](content/LICENSE.md).
