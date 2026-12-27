# cvcli

My CV as a small terminal-style operating system. In the browser it is a window with a kernel, a display and a set of apps (`cv`, `man`, `ps`, `fetch`, `gravity`, …); the same apps run in a real terminal through the Node CLI.

Live: <https://cv.vishota.com> (English and Russian).

```sh
pnpm install
pnpm dev          # the browser version
pnpm tty          # the terminal version (Ctrl+] exits); pnpm tty "help" runs one command and exits
pnpm test         # smoke test of the kernel and the apps
pnpm deploy       # build and deploy to Cloudflare Workers
```

This is the source of one site, not an npm package.

README written with AI assistance.
