# Fonts for Claude's screenshots

These fonts are **not** loaded by the website. They are kept here so Claude can render
Khmer text correctly when taking test screenshots in a new session.

Install (Linux):

```sh
mkdir -p ~/.local/share/fonts && cp docs/fonts/*/*.ttf ~/.local/share/fonts/ && fc-cache -f
```

Fonts: Kantumruy Pro, Metal, Suwannaphum — all under the SIL Open Font License (see each `OFL.txt`).
