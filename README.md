# c15t Cookie Not Persisting - Reproduction

Minimal reproduction for [c15t/c15t#546](https://github.com/c15t/c15t/issues/546)

## Bug Description

When using `mode: 'c15t'` with a hosted consent.io backend, consent preferences are not persisting after page reload. The c15t cookie is **not being set** when the user clicks "Reject All", but it IS set on reload (with a new consent ID and default values).

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create `.env.local` with your consent.io backend URL:

   ```
   NEXT_PUBLIC_C15T_URL=https://your-instance.c15t.dev
   ```

3. Run the dev server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000)

## Steps to Reproduce

1. Clear all cookies in browser DevTools
2. Reload the page - cookie banner appears
3. Open browser console to see debug output
4. Click "Reject All"
5. Check console - note that `cookie` shows NO c15t cookie
6. Reload the page
7. Check console - now c15t cookie exists but with NEW consent ID and all consents = true

## Expected Behavior

After clicking "Reject All", the c15t cookie should be set immediately with the rejected preferences.

## Actual Behavior

- Cookie is NOT set when clicking "Reject All"
- On reload, a NEW consent record is created with default values (all true)
- User's rejection is lost

## Environment

- `@c15t/nextjs` v1.8.1
- Next.js 15 (App Router)
- Node.js 20+
