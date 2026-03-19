'use strict';

Object.defineProperty(exports, '__esModule', {
  value: true,
});
Object.defineProperty(exports, 'DEFAULT_MARKDOWN_RULES', {
  enumerable: true,
  get: function () {
    return _types.DEFAULT_MARKDOWN_RULES;
  },
});
Object.defineProperty(exports, 'MarkdownElementType', {
  enumerable: true,
  get: function () {
    return _types.MarkdownElementType;
  },
});
exports.MarkdownView = void 0;
var _react = _interopRequireWildcard(require('react'));
var _reactNative = require('react-native');
var _types = require('./types');
var _jsxRuntime = require('react/jsx-runtime');
function _interopRequireWildcard(e, t) {
  if ('function' == typeof WeakMap)
    var r = new WeakMap(),
      n = new WeakMap();
  return (_interopRequireWildcard = function (e, t) {
    if (!t && e && e.__esModule) return e;
    var o,
      i,
      f = { __proto__: null, default: e };
    if (null === e || ('object' != typeof e && 'function' != typeof e))
      return f;
    if ((o = t ? n : r)) {
      if (o.has(e)) return o.get(e);
      o.set(e, f);
    }
    for (const t in e)
      'default' !== t &&
        {}.hasOwnProperty.call(e, t) &&
        ((i =
          (o = Object.defineProperty) &&
          Object.getOwnPropertyDescriptor(e, t)) &&
        (i.get || i.set)
          ? o(f, t, i)
          : (f[t] = e[t]));
    return f;
  })(e, t);
}
// Re-export types for convenience

const NativeMarkdownView = (0, _reactNative.requireNativeComponent)(
  'MarkdownView'
);
const MarkdownView = (props) => {
  const { onNativeSizeChange, markdownRules } = props;
  const [nativeHeight, setNativeHeight] = (0, _react.useState)(0);

  // Merge user rules with defaults
  const finalRules = (0, _react.useMemo)(() => {
    if (!markdownRules) {
      return _types.DEFAULT_MARKDOWN_RULES;
    }
    return {
      ..._types.DEFAULT_MARKDOWN_RULES,
      ...markdownRules,
    };
  }, [markdownRules]);

  // Serialize rules to JSON for native modules
  const rulesJson = (0, _react.useMemo)(() => {
    return JSON.stringify(finalRules);
  }, [finalRules]);

  // Default values (maintained for backward compatibility)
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
  const mergedProps = {
    ...defaultProps,
    ...props,
    markdownRulesJson: rulesJson,
  };
  const fontSize = mergedProps.markdownFontSize;
  // Minimum height based on font size (single line)
  const minHeight = fontSize * 1.5;
  const handleNativeSizeChange = (0, _react.useCallback)(
    (event) => {
      const { height } = event.nativeEvent;
      if (height > 0 && Math.abs(height - nativeHeight) > 0.5) {
        setNativeHeight(height);
      }
      onNativeSizeChange?.(event);
    },
    [nativeHeight, onNativeSizeChange]
  );

  // Use nativeHeight if available, otherwise minHeight ensures visibility
  const dynamicStyle = {
    minHeight: minHeight,
    height: nativeHeight > 0 ? nativeHeight : undefined,
  };
  const nativeView = /*#__PURE__*/ (0, _jsxRuntime.jsx)(NativeMarkdownView, {
    ...mergedProps,
    style: [dynamicStyle, props.style],
    onNativeSizeChange: handleNativeSizeChange,
  });
  return nativeView;
};
exports.MarkdownView = MarkdownView;
//# sourceMappingURL=index.js.map
