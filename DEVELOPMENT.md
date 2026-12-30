# GroceryLens development log

## Current status

Phase 2 adds a temporary welcome screen for checking the design system. The product owner tested the welcome screen on a physical iPhone using Expo Go. Android testing does not block initial UI development.

## Phase 2 verification

- The owner confirmed light and dark rendering, automatic system appearance switching, “Show a shopping tip” and “Back to welcome”. The owner approved the colours and typography.
- Strict TypeScript, ESLint (`npm run lint`) and Expo Doctor (20/20) passed. Both iOS and Android JavaScript bundles compiled.
- Calculated contrast across both palettes was at least 5.18:1 for text, 6.59:1 for button labels and 3.60:1 for borders on the intended backgrounds.
- Both simulator checks stopped at device startup because the tools listed below were unavailable. Android device testing, accessibility font scaling and performance remain unverified.

## Completed milestones

- Configured Expo ESLint and added shared theme tokens, Screen, ThemedText, PrimaryButton and a temporary WelcomeScreen.
- Verified the starter on a physical iPhone using Expo Go.
- Established the Expo SDK 58 starter with strict TypeScript and a committed npm lockfile.
- Initial environment inspection found no missing dependencies. TypeScript passed and Expo Doctor passed 20 of 20 checks.
- Documented the product requirements, [development guidelines](AGENTS.md) and [local setup](README.md).

## Next development task

Check the welcome screen with larger accessibility text sizes on iPhone. Watch for clipping or unreachable controls.

## Pending milestones

1. Test the welcome screen on a physical Android phone and measure performance on supported devices. Test disabled and loading states separately, including repeated taps.
2. Set up Expo Router and the four tabs. Build and test Home first.
3. Add manual search, barcode scanning and photo recognition one input method at a time. Verify uncertain matches with the shopper.
4. Connect authorized store and flyer sources. Validate exact comparisons, offer eligibility and price freshness.
5. Add flyer browsing, potential price matches, shopping lists and favourites. Defer price drop alerts to a later release.

## Known issues and constraints

- **Android** — Device testing is outstanding. The Android SDK was absent from its usual location and the adb device tool was unavailable on the command path.
- **iOS simulator** — The smoke check stopped before launch because Xcode's simctl simulator tool was unavailable. Install or select full Xcode for simulator testing.
- **Dependency audit** — npm reported three moderate findings along one dependency chain, Expo 58.1.5 → @expo/fingerprint 0.22.0 → minimatch 10.2.6. Two advisories cover [excessive resource use](https://github.com/advisories/GHSA-g3hv-75wg-m249) and [incorrect pattern escaping](https://github.com/advisories/GHSA-c859-jr93-m5j4). The proposed forced fix would downgrade Expo to 52.0.49. No fix was applied. Recheck for a compatible patch before changing versions.
- **Configuration** — Expo Router is absent. Android package and iOS bundle identifiers remain unset for native builds.
- **Licence** — The existing MIT licence credits Expo. Review licensing for original commercial code before distribution while preserving applicable notices.

## Technical decisions

- Keep the locked versions and strict TypeScript to catch mistakes early. Use Expo Router under `src/app/` when navigation begins. Let Expo generate native projects.
- Use free tools where possible. Review pricing and authorization before selecting data providers.
- Compare only verified exact products. Show store, CAD price, freshness and offer type so shoppers can judge whether a deal applies.

## Testing checklist

Use this checklist for each relevant change. Record actual results, including skipped checks and blockers, alongside the milestone.

- [ ] Run typecheck and lint as described in AGENTS.md. Run Expo Doctor after dependency or configuration changes.
- [ ] Verify startup and changed flows on Android and iOS. Check performance on older supported devices.
- [ ] Check light and dark appearance, larger text, contrast, touch targets and repeated taps.
- [ ] Test loading, empty, offline, permission denial, error and retry states.
- [ ] Reject mismatched sizes, counts and variations. Confirm uncertain scans.
- [ ] Verify store, CAD amount, freshness, promotion and membership conditions. Keep sample prices clearly labelled.
- [ ] Check that logs and tracked files contain no credentials or sensitive customer data.
