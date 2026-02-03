# React Native Markdown Native

A high-performance, native Markdown rendering library for React Native that uses native `TextView` (Android) and `UITextView` (iOS 15+) for superior text handling, selection, and accessibility.

## Features

- 🚀 **Native Performance**: Uses native text components instead of WebViews or complex JS view hierarchies.
- 📱 **Native Text Selection**: Supports standard OS text selection, copy/paste, and context menus.
- 🎨 **Full Styling Control**: Customizable fonts, colors, spacing, and layout.
- 🔗 **Link Handling**: Native handling of links with customizable colors.
- 🧵 **Complex Layouts**: Supports lists, paragraphs, and standard markdown formatting.
- ⚡ **Autolinking**: Easy installation with React Native autolinking.

## Installation

```bash
yarn add file:./modules/react-native-markdown-native
# or if it was an npm package:
# yarn add react-native-markdown-native
```

### iOS Setup

Requires iOS 15.0 or higher.
Run `pod install` in your `ios` directory.

### Android Setup

The library supports React Native autolinking. No manual configuration is required in `settings.gradle` or `build.gradle`.

## Usage

```tsx
import { MarkdownView } from 'react-native-markdown-native';

const MyComponent = () => {
  return (
    <MarkdownView
      markdownText="# Hello World\nThis is **bold** and *italic* text."
      style={{ width: '100%', height: 200 }}
      markdownFontSize={16}
      markdownColor="#000000"
    />
  );
};
```

## Props API

| Prop                       | Type       | Default      | Description                                                              |
| -------------------------- | ---------- | ------------ | ------------------------------------------------------------------------ |
| `markdownText`             | `string`   | **Required** | The markdown content to render.                                          |
| `markdownFontSize`         | `number`   | `16`         | Font size in points.                                                     |
| `markdownColor`            | `string`   | `#000000`    | Text color (hex code).                                                   |
| `markdownFontFamily`       | `string`   | `undefined`  | Font family name. Must be linked in your app.                            |
| `markdownLinkColor`        | `string`   | `#007AFF`    | Color of links.                                                          |
| `markdownSelectionColor`   | `string`   | `#ACCEF7`    | Background color for selected text.                                      |
| `markdownSelectable`       | `boolean`  | `true`       | Enables/disables text selection.                                         |
| `markdownScrollEnabled`    | `boolean`  | `false`      | Enables/disables internal scrolling (useful for long content).           |
| `markdownLineSpacing`      | `number`   | `0`          | Extra spacing between lines.                                             |
| `markdownParagraphSpacing` | `number`   | `0`          | Spacing between paragraphs.                                              |
| `onNativeSizeChange`       | `function` | `undefined`  | Callback when content size changes `{ nativeEvent: { width, height } }`. |

### List Styling

| Prop                        | Type     | Default | Description                      |
| --------------------------- | -------- | ------- | -------------------------------- |
| `markdownBulletIndent`      | `number` | `20`    | Indentation for bullet points.   |
| `markdownListLeftInset`     | `number` | `10`    | Left margin for the entire list. |
| `markdownListSpacingBefore` | `number` | `0`     | Spacing before a list block.     |
| `markdownListSpacingAfter`  | `number` | `0`     | Spacing after a list block.      |

## Platform Differences

### iOS

- Uses `UITextView` with `try AttributedString(markdown: options:)`.
- Requires iOS 15+.
- Supports native data detectors (links, phone numbers, etc).

### Android

- Uses `TextView` with `Markwon` library.
- Supports smart touch handling for seamless integration with `FlatList` and `ScrollView`.
- **Note**: When using inside a `FlatList`, ensure `removeClippedSubviews={false}` is set on the FlatList to allow the selection context menu to appear correctly.

## Troubleshooting

### Text Selection in FlatList (Android)

If you are using `MarkdownView` inside a `FlatList` on Android, the text selection context menu might not appear if `removeClippedSubviews` is true.

**Fix:**

```tsx
<FlatList
  removeClippedSubviews={false} // REQUIRED for Android selection menu
  nestedScrollEnabled={true}
  // ... other props
/>
```

### Autolinking Issues

If the native module is not found:

1. Ensure `react-native.config.js` exists in the module root.
2. Run `npx react-native config` to verify the module is detected.
3. Clean build: `cd android && ./gradlew clean`.
