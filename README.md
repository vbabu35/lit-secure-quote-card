# Accessible & Security-Hardened Lit Quote Card

A lightweight, zero-dependency Web Component built with **Lit (ES6+ JavaScript)** demonstrating enterprise front-end engineering practices: **OWASP input/state hardening**, **WCAG 2.1 AA accessibility**, **Open-WC unit testing**, and **Playwright E2E CI/CD automation**.

## Engineering Decisions

- **Framework-Agnostic Web Components (Lit):** Built on native Custom Elements and Shadow DOM for clean encapsulation and seamless portability across micro-frontends.
- **OWASP Front-End Security Hygiene:** Encapsulates sensitive quote state using private class fields (`#quote`) and frozen read-only getters (`quoteSummary`), avoids `unsafeHTML`, and enforces strict allowlist/pattern sanitization (`src/utils/sanitize.js`).
- **Accessibility First (WCAG 2.1 AA):** Uses semantic `<article>`, `<dl>`, `aria-pressed`, `aria-expanded`, `aria-controls`, high-contrast focus rings (`:focus-visible`), and automated `@open-wc/testing` axe-core audits.
- **Automated Quality Gates:** Combines fast unit/a11y tests (`Web Test Runner` + `Mocha/Chai`) with full browser keyboard E2E tests (`Playwright`) in GitHub Actions.

## Quick Start

```bash
npm install
npm start       # Launch local dev server
npm test        # Run Open-WC unit & accessibility tests
npm run test:e2e # Run Playwright E2E regression tests
```
