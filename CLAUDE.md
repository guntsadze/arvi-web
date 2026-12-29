# CLAUDE.md

arvi is a social network for car lovers: garages, car histories, posts, groups,
events, chat and a marketplace. This repo is the website: Next.js 16 App Router,
React 19, Tailwind 4, Redux Toolkit. The API is a separate repo next to it,
`../arvi`, and its CLAUDE.md holds the security rules.

Talk to the user in Georgian. Be critical, don't just agree.

## Rules

- **No file over 150 lines.** ESLint enforces it. `eslint.oversized-files.mjs`
  lists the older files that still break it; the list only shrinks. Changing
  one of those files a lot? Split it first.
- **Code must be easy for a person to read.** Small components, plain names, one
  job per file. Comments say why, not what.
- **Commit finished work, never push** until the user says so. The API is pushed
  first and must be live before this repo is pushed to `master`.
- Search for an existing component, hook or helper before writing one.
- Text the user sees is Georgian.
- **Text must be readable:** contrast 4.5:1 or more, never smaller than 12px. The
  sizes and what each is for are in `app/globals.css` (`text-2xs` to `text-lg`).
  `text-accent` is light, `bg-accent` is dark. Amber (`bg-primary` with
  `text-primary-foreground`) is for main buttons, `bg-highlight` for small marks.
- **One font:** the device's own (`--font-sans` in `app/globals.css`). No
  `font-mono`, `uppercase`, `italic` or `tracking-*`: in Georgian they look like
  another font. The heaviest weight is `font-bold`.

## Commands

```bash
npm run dev                  # http://localhost:5012, API: NEXT_PUBLIC_API_URL, else :5013
npx tsc --noEmit             # must print nothing
npx eslint <changed files>   # must be clean for files you add
npm run build
```

The build checks types too and stops on an error. There are no tests here, so
check a change in the browser.

## Where things are

```
app/(main)/       the site itself         app/(auth)/   login, register
components/<area> by feature              components/ui basic controls
services/         all API calls           hooks/        data and behaviour
types/            API and form types      store/        Redux: user, open chats
constants/routes.ts  public routes        proxy.ts      sends guests to login
```

A page loads data and picks the layout, a component draws, a hook holds the
behaviour, a service talks to the API. Don't call the API from a component
without a service.

## Use these

- **API calls:** `apiClient` in the browser (`lib/api.ts`: refreshes the session,
  opens the login window), `serverGet` in server components.
- **Errors:** `getApiErrorMessage(error, fallback)`. `apiClient` rejects with a
  plain `Error`, not an `AxiosError`. Every request needs a failure state: a
  missing `catch` leaves the spinner turning forever.
- **Behind a window:** the class `behind-window` on the layer that covers the page
  (dimmed and blurred), never a black background. Only full-screen photos differ.
- **The window itself:** `window-glass`, smoked glass that the page shows through.
  Boxes inside it are see-through too, never a solid background.
- **Form fields:** `Input`, `Textarea`, `Select` and `DateInput` from
  `components/ui`, always with `label`. The label lies inside like a placeholder
  and moves onto the frame, so nothing else may name the field above it. Never
  write a bare `<input>`, `<select>` or `<textarea>` in a form; a new kind of
  field is built on `FieldFrame` (its styles are in `app/field.css`). Only the
  chat, comments, the search in the header and the SMS code have their own.
- **Long lists:** `useInfiniteScroll<T>`.
- **Uploads:** `useMediaUpload`. **SMS codes:** `useOtpRequest`.
- **Colours:** the tokens in `app/globals.css`, never hex values. `primary` is
  the amber action colour, that of the dials in a BMW E90. `accent` is a quiet
  grey, not a highlight.
  Both themes are there, so never write `text-white` or `bg-black` on a page.
  What lies over a photo or a black backdrop gets the class `dark`.
- **Corners:** one size for the whole site, `--radius` in `app/globals.css`. Use
  `rounded-md`; `rounded-full` only for circles.

## Loading and movement

Every new page, list and window gets both, from the first version. A change that
adds one without them is not finished.

- **Loading:** a skeleton in the shape and height of what is coming, never a lone
  spinner or the word "იტვირთება". Ready ones are in `components/loaders/`; build
  new ones there from `Loading` and `Skeleton` (`components/ui/Skeleton.tsx`).
- **A new page** also gets its own `loading.tsx` with the same skeleton, and the
  same one as the `fallback` of its `<Suspense>`.
- **The first screen is drawn on the server.** Never `ssr: false` around a page.
  What only the browser knows (window size, theme) comes from `useMediaQuery`,
  null at first, and `useIsInBrowser`; numbers go through `lib/formatNumber.ts`.
- **Links in lists and menus:** `HoverLink` (`components/ui/HoverLink.tsx`).
- **Car photos:** `CarImage`. The car's outline draws itself until the photo comes.
- **Buttons that wait for the API:** `isLoading` of `ui/Button`.
- **Cards that appear:** the class `rise-in`. **Menus:** `drop-in`. Both are in
  `app/motion.css`.
- **Windows:** `SidePanel`, `LargeWindow` for a big form, or a `motion` element with a movement from
  `lib/windowMotion.ts`. Render it inside `<AnimatePresence>`, or it vanishes
  instead of closing.
- **What unfolds in place:** `Fold` (`components/ui/Fold.tsx`).
- **Likes:** `LikeHeart`.
- Less motion asked for on the device means less motion here: a new CSS animation
  needs its `prefers-reduced-motion` rule. No streaks of light, no shimmer.

## Traps

- The session is in HttpOnly cookies, so scripts can't read it.
- The API leaves out what the viewer may not see: `vin`, `licensePlate` and
  the price and receipt of a service or modification come only to the car's owner, `phone` and `email` only to the user. Render them
  only when present.
- An edit form must load everything it later saves. Sending a list replaces the
  old one, and that has already erased photos once.
- A new page that guests may open must be added to `constants/routes.ts`.
- React Compiler is on: don't add `useMemo` or `useCallback` by habit.
