# expo-backdrop docs

The docs site for [expo-backdrop](https://github.com/rit3zh/expo-backdrop), live at [backdrop.rit3zh.dev](https://backdrop.rit3zh.dev). Next.js and Tailwind, deployed to Cloudflare Workers with [OpenNext](https://opennext.js.org/cloudflare).

```bash
npm install
npm run dev        # http://localhost:3000
npm run preview    # build, then run it in the Workers runtime
npm run deploy     # build, then deploy to Cloudflare
```

Run `npm run typecheck` and `npm run lint` before you push.

## Where things are

- `src/app/docs`: one folder per page
- `src/config/docs.ts`: the sidebar, and the order the previous and next links follow
- `src/components/demos`: the live demos. `progressive-blur.tsx` is a port of the package's `ProgressiveBlurView.swift`; update both together
- `src/lib/tints.ts`: the iOS material behind each tint, measured on iOS 27, as CSS filters

Every page is prerendered, so the Worker only serves static files. The name it deploys under is in `wrangler.jsonc`.
