# myuni-notes

MYUNI Note LM

Kaynaklı not defteri deneyimi. Görsel kimlik MyUNI (logo, renkler, tipografi) ile uyumlu; yapı NotebookLM benzeri üç kolonlu çalışma alanına dayanır.

## Geliştirme

```bash
npm install
npm run dev
```

`.env.local` içinde Clerk anahtarları gerekir (`NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`).

- Ana sayfa: `/` (herkese açık)
- Giriş / kayıt: `/sign-in`, `/sign-up` (header’dan)
- Not defteri: `/notebook/[id]` (giriş zorunlu)
