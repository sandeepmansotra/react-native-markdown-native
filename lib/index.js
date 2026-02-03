'use strict';
var __createBinding =
  (this && this.__createBinding) ||
  (Object.create
    ? function (o, m, k, k2) {
        if (k2 === undefined) k2 = k;
        var desc = Object.getOwnPropertyDescriptor(m, k);
        if (
          !desc ||
          ('get' in desc ? !m.__esModule : desc.writable || desc.configurable)
        ) {
          desc = {
            enumerable: true,
            get: function () {
              return m[k];
            },
          };
        }
        Object.defineProperty(o, k2, desc);
      }
    : function (o, m, k, k2) {
        if (k2 === undefined) k2 = k;
        o[k2] = m[k];
      });
var __setModuleDefault =
  (this && this.__setModuleDefault) ||
  (Object.create
    ? function (o, v) {
        Object.defineProperty(o, 'default', { enumerable: true, value: v });
      }
    : function (o, v) {
        o['default'] = v;
      });
var __importStar =
  (this && this.__importStar) ||
  function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null)
      for (var k in mod)
        if (k !== 'default' && Object.prototype.hasOwnProperty.call(mod, k))
          __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
  };
Object.defineProperty(exports, '__esModule', { value: true });
exports.MarkdownView = void 0;
const react_1 = __importStar(require('react'));
const react_native_1 = require('react-native');
const NativeMarkdownView = (0, react_native_1.requireNativeComponent)(
  'MarkdownView'
);
const MarkdownView = (props) => {
  const [nativeHeight, setNativeHeight] = (0, react_1.useState)(0);
  // Default values
  const defaultProps = {
    markdownFontSize: 16,
    markdownColor: '#000000',
    markdownFontFamily: undefined,
    markdownSelectionColor: '#ACCEF7',
    markdownScrollEnabled: false,
    markdownSelectable: true,
    markdownLinkColor: '#007AFF',
    markdownLineSpacing: 0,
    markdownParagraphSpacing: 0,
    markdownBulletIndent: 20,
    markdownListLeftInset: 10,
    markdownListSpacingBefore: 0,
    markdownListSpacingAfter: 0,
  };
  const mergedProps = { ...defaultProps, ...props };
  const fontSize = mergedProps.markdownFontSize;
  // Minimum height based on font size (single line)
  const minHeight = fontSize * 1.5;
  const handleNativeSizeChange = (0, react_1.useCallback)(
    (event) => {
      const { height } = event.nativeEvent;
      if (height > 0 && Math.abs(height - nativeHeight) > 0.5) {
        setNativeHeight(height);
      }
      props.onNativeSizeChange?.(event);
    },
    [nativeHeight, props.onNativeSizeChange]
  );
  // Use nativeHeight if available, otherwise minHeight ensures visibility
  const dynamicStyle = {
    minHeight: minHeight,
    height: nativeHeight > 0 ? nativeHeight : undefined,
  };
  const nativeView = react_1.default.createElement(NativeMarkdownView, {
    ...mergedProps,
    style: [dynamicStyle, props.style],
    onNativeSizeChange: handleNativeSizeChange,
  });
  return nativeView;
};
exports.MarkdownView = MarkdownView;
