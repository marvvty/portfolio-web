# Portfolio

Single-page portfolio built with Angular 22 (standalone, zoneless, signals) and prerendered to static files.

## Scripts

| Command                | Purpose                                                          |
| ---------------------- | ---------------------------------------------------------------- |
| `npm start`            | Dev server on `:4200`, proxies `/api` to `http://localhost:3000` |
| `npm run build`        | Production build and prerender into `dist/portfolio-web/browser` |
| `npm test`             | Unit tests once (Vitest)                                         |
| `npm run test:watch`   | Unit tests in watch mode                                         |
| `npm run lint`         | ESLint, including the layer boundaries                           |
| `npm run stylelint`    | Stylelint (BEM names, colors only in `_theme.scss`)              |
| `npm run format`       | Prettier write                                                   |
| `npm run format:check` | Prettier check                                                   |

## Structure

```
src/app/
  layout/            header, footer, ambient background
  shared/ui/         avatar, button, card, tag
  shared/services/   clock
  features/home/     pages, components, services, constants, models
src/styles/          _theme (tokens), _mixins, reset, _layout
```

Dependencies point one way: `features` to `layout` to `shared`.

## CV download

The Contact section calls `GET /api/cv`. The backend must answer with `Content-Type: application/pdf`; the browser saves it as `Mykhailo_Kopylets_CV.pdf`. Any other content type, an error or a 15 s timeout shows an error message. The button is locked while the request runs and for 3 s afterwards. Rate limiting is the backend's job.

In development `proxy.conf.json` forwards `/api` to `http://localhost:3000`. In production serve `/api` from the same origin or change `apiUrl` in `src/environments/environment.ts`.

## Deploy

`npm run build` writes a static site to `dist/portfolio-web/browser`. Upload that folder to any static host. Auto-CSP is not enabled because Angular does not allow it together with prerendering.
