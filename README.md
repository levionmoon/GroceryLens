# GroceryLens

GroceryLens is a private commercial project for Android and iOS. Its goal is to help Canadian shoppers point a camera at a grocery product and find the lowest nearby price for the same brand, size, pack count and variety.

## Development status

Search 30 sample products, compare illustrative CAD offers and manage a shopping list and favourites on this device. Choose a shopping area manually or use foreground location. Prices remain samples regardless of the selected area. Scanning, flyers and live retailer connections are planned. See [development progress and testing](DEVELOPMENT.md) and [coding guidelines](AGENTS.md).

## Technology

Expo SDK 58, React Native 0.88.2, React 19.3.0 and TypeScript 6.0.3 with strict checks enabled. The npm lockfile records the compatible dependency versions.

## Run locally

Install Node.js with npm and a compatible version of Expo Go on an Android phone or iPhone. From the project directory, restore the locked dependencies on first setup, then start Expo.

```sh
npm ci
npm start
```

Keep the phone and computer on the same Wi-Fi network. Scan the terminal QR code using Expo Go on Android or Camera on iOS. Expect the GroceryLens Home screen. Press Ctrl+C in the terminal to stop Expo.

## Planned features

- Photograph products and shelf labels, scan barcodes or search by name.
- Compare exact matches at nearby stores in Canadian dollars, with price freshness and offer conditions.
- Browse flyers and discover possible price matches.
- Receive price drop alerts in a later release.
