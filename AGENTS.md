# GroceryLens development guidelines

GroceryLens is a private commercial, camera-first grocery price comparison app for Canada. Build for **Android and iOS only**, even where generic Expo instructions mention web. Use mobile-first React Native, Expo SDK 58 and strict TypeScript. Preserve the compatible versions in the lockfile.

## Market rollout and data integrity

- Prioritize Nanaimo, British Columbia. Expand next to Vancouver and other BC markets. Keep models and navigation suitable for nationwide Canadian coverage.
- Store branch data outside the UI. Record stable IDs, verification date, official address and coordinate sources. Exclude unresolved locations from distance results. Keep straight-line distances distinct from driving distances.
- Keep branch verification separate from price verification. Never join samples to real branches using retailer names. Use only authorized, current offers for the exact verified store ID.
- Record provenance and usage rights before adding logos or photographs. Label illustrative assets and retain attribution for municipal data.

## Premium Product Quality Standards

GroceryLens must deliver a premium consumer experience and remain free for customers. Prioritize quality over development speed. Evaluate every feature for **visual quality, functional correctness, reliability, accessibility, performance and maintainability**.

- Maintain a consistent, original GroceryLens identity. Use deliberate spacing, typography and alignment. Avoid generic AI-generated UI patterns and visual clutter.
- Follow native iOS and Android interaction conventions. Give immediate touch feedback, use smooth transitions and respect reduced-motion preferences. Support screen readers and scalable text.
- Prevent accidental taps and duplicate submissions. Make loading, empty, offline and error states clear, with a useful next step when possible.
- Never present uncertain product matches as confirmed or outdated prices as current.
- Optimize rendering, memory, battery and network usage. Clearly distinguish performance goals from measured results and describe the test conditions for any measurements.
- Avoid unnecessary dependencies and technical debt. Test critical business logic and edge cases. Never hide errors or bypass failing checks.
- Review changes for regressions before declaring work complete. Keep incomplete or non-functional features out of releases.

## Working with the product owner

- Read [the roadmap and current status](DEVELOPMENT.md) and inspect relevant files before implementation. Reuse working code, preserve existing behaviour and avoid unrelated rewrites.
- Build and test one feature at a time. Prefer small reusable components, few dependencies and simple architecture. Keep older supported devices responsive.
- Prefer free tools and minimize operating costs. Get approval before introducing paid services. Avoid forced upgrades. Never run `npm audit fix --force` without explicit approval.
- Protect credentials, photos, location and other sensitive data. Never commit secrets or environment credentials. Keep private service keys out of the mobile app.
- Handle errors with clear recovery steps. Design loading, empty and offline states. Guard against accidental taps and duplicate actions.
- Run relevant checks and report failures, skipped checks and remaining uncertainty. Never claim untested functionality works. Update DEVELOPMENT.md with verified progress only.
- Keep replies concise. Explain important decisions and trade-offs in plain language for a product owner with limited programming experience.

## Product and interaction design

Let shoppers photograph products and shelf labels, scan barcodes or search manually. Help them find the cheapest exact match nearby, browse flyers, create shopping lists, save favourites and discover potential price matching opportunities. Plan price drop alerts for a later release.

- Home shows GroceryLens branding, the current shopping location with manual selection, product search, a prominent **Scan a Product** button and nearby grocery deals.
- Bottom tabs in order are **Home**, **Flyers**, **Shopping List** and **Saved**.
- Aim for a premium, Apple-inspired minimalist interface that is easy to use at any age. Follow system appearance automatically with soft white in light mode, charcoal in dark mode and muted blue as the primary colour.
- Use scalable native system typography, accessible contrast, comfortable touch targets, rounded corners, consistent spacing and subtle motion. Avoid unnecessary gradients, clutter and excessive decoration.

## Product identity and price accuracy

- Validate brand, product name, weight or volume, package count, variation and UPC or EAN where available. Ask the shopper to confirm uncertain recognition before comparing.
- Different sizes or pack counts are never exact matches. For example, a two-pack of 500 g bags differs from a single 1 kg bag. Rank only verified exact matches when identifying the cheapest offer.
- Use automated, authorized retailer and flyer integrations. Do not depend on customer price submissions. Never invent prices or availability. Clearly label sample data and keep it separate from live results.
- Show CAD prices for the specific store, when each price was checked and any offer conditions. Distinguish regular, promotional and membership prices. Describe price matching as a possibility, never a guarantee.

## Scope of checks

For documentation-only tasks, verify links, content and the file diff. The Expo typecheck, lint and device checks below apply to application changes. Expo lint can automatically install packages when ESLint is missing. If installation is out of scope, report lint as blocked.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo SDK, Expo Services, or React Native API:

1. Run `npx @expo/agent-cli docs:search <query>`.
2. If the CLI can't find docs for this SDK, use the major version of `expo` in `package.json` to fetch `https://docs.expo.dev/versions/v<major>.0.0/`.
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Expo Services

- Use Expo Build (`eas build`, formerly EAS Build) to build and sign the app in the cloud without local Xcode or Android Studio.
- Use Expo Submit (`eas submit`, formerly EAS Submit) to submit builds to the app stores.
- Use Expo Update (`eas update`, formerly EAS Update) to ship over-the-air updates.

Run EAS CLI as `bunx eas-cli <command>` in Bun projects or `npx eas-cli@latest <command>` otherwise. Use that form wherever the docs show `eas <command>`.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library, run `npx @expo/agent-cli status` to learn whether the app is compatible with Expo Go or needs a development build.
- Install packages with `npx @expo/agent-cli install <package>`, never with npm, yarn, pnpm, or bun add. It resolves SDK-compatible versions.
- Before you declare a task done, run `npx @expo/agent-cli typecheck` and `npx @expo/agent-cli lint`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies.

<!-- BEGIN EXPO AGENT CLI MANAGED BLOCK -->
<!-- Generated by `npx @expo/agent-cli agents:setup`. Everything inside the markers is overwritten on the next run. -->

## Commands

For the operations listed below, use `@expo/agent-cli` in place of the equivalent commands elsewhere in this file or in loaded skills. Use `bunx` instead of `npx` when `bun.lock` is present.

- `npx @expo/agent-cli status` — the SDK version, the native directories, whether Expo Go can run the app, and suggested next steps
- `npx @expo/agent-cli install <pkg>` — install a package at the version this SDK wants, and report what it changes natively. `install --fix` repairs incompatible versions.
- `npx @expo/agent-cli dev --ios` (or `--android` or `--web`) — get the app onto a device: it prints the plan, then runs it, and builds only when the project needs a build. Add `--plan` to print the steps without running them.
- If Metro is running when you add a platform-specific file (such as `*.web.ts`) or add, edit, or remove Metro config, run `npx @expo/agent-cli dev:stop` and repeat the original dev or start command before checking the app.
- `npx @expo/agent-cli smoke --ios` (or `--android`) — the gate before you are done: the dev server bundles, the app is up, and nothing threw. It also saves a screenshot of the app and prints its path; open it to check what the screen shows.

For everything else, run `npx @expo/agent-cli help workflow`: the other commands in order, the exit codes, and the `--json` contract. `npx @expo/agent-cli help <command>` gives the options and examples of one command.

## Expo docs

- `npx @expo/agent-cli docs:search <query>` detects the project’s SDK, downloads missing docs, and returns ranked matches with local file paths and line numbers.
- `npx @expo/agent-cli docs:sync` downloads or refreshes the docs without a search.

Both commands print the docs root and the selected SDK’s API reference directory. Skip other SDKs under `versions/`. Prefer local files over web requests. For `https://docs.expo.dev/<path>.md`, open `<path>.md` under the docs root.

## Devices

Each worktree gets its own device: `dev` and `smoke` create or reuse a simulator or emulator bound to this worktree, and `navigate` and the `runtime:*` commands use that device. Agents in parallel worktrees do not share one.
Run `npx @expo/agent-cli dev --ios` (or `--android`) before `navigate`, `runtime:reload` or `runtime:stop`, or they refuse with `NO_BOUND_DEVICE` and name the command. Never boot, shut down or delete a simulator named `agent-cli …` yourself, and never kill an emulator instance started with `-read-only`; it may be bound to another worktree.

## Expo skills

For work on Expo apps or Expo Services, start with the `expo-overview` skill. If unavailable, ask the user whether to run `npx @expo/agent-cli agents:setup` to install Expo skills for their user account. Then read any relevant package skills listed below.

<!-- BEGIN EXPO PACKAGE SKILLS -->

## Package skills

No package skills are available.

Run `npx @expo/agent-cli skills:sync` after changing dependencies to refresh this index. Run `npx @expo/agent-cli skills:list` to see available package skills.

<!-- END EXPO PACKAGE SKILLS -->

Commands end with a `Suggested next:` section — suggested follow-up commands, not required steps. Run one only when it serves your current goal.

## Feedback

If an Expo tool, skill, or doc leaves you guessing, forces a workaround, or gives incorrect guidance, offer to send feedback with `npx @expo/agent-cli feedback`.

Never include secrets or personal data. Show the user the message and get their consent before sending. If they decline, do not ask again this session.

<!-- END EXPO AGENT CLI MANAGED BLOCK -->
