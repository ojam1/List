# RestaurantList

A React Native app that displays a list of Nando's restaurants fetched from a remote source. Tapping a restaurant opens its page in an in-app WebView.

## Requirements

- Node >= 22.11.0
- Ruby / Bundler (for CocoaPods on iOS)
- Xcode (iOS) or Android Studio (Android)

If you haven't set up a React Native environment before, follow the [official environment setup guide](https://reactnative.dev/docs/set-up-your-environment) first.

## Installation

1. **Install JS dependencies**

   ```sh
   npm install
   ```

2. **Install iOS native dependencies**

   Install CocoaPods itself (first time only):

   ```sh
   bundle install
   ```

   Then install the pods:

   ```sh
   bundle exec pod install --project-directory=ios
   ```

## Running the app

Run on your target platform:

```sh
# iOS
npm run ios

# Android
npm run android
```

## Testing

Run the full test suite:

```sh
npm test
```

Run a specific test file:

```sh
npx jest src/screen/Main/Main.test.tsx
```

Run with coverage:

```sh
npx jest --coverage
```

## Linting

```sh
npm run lint
```

## Project structure

```
src/
  components/
    Card/           # Restaurant card (name + address)
    List/           # FlatList wrapper for restaurant rows
    Typeography/    # Text component with size variants
    WebViewModal/   # Modal wrapping a WebView
  hooks/
    useRestaurants/ # Fetches restaurant list from remote JSON
  screen/
    Main/           # Root screen — orchestrates list + modal
  styles/           # Shared styles
  types/            # Shared TypeScript types
  utils/
    appVersion      # Native module bridge for app version
specs/              # Turbo module specs (NativeAppVersion)
```

## Data source

Restaurant data is fetched at runtime from:

```
https://storage.googleapis.com/nandos-engineering-public/coding-challenge-rn/restaurantlist.json
```
