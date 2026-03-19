'use strict';

import React, { useState, useCallback, useMemo } from 'react';
import { requireNativeComponent } from 'react-native';
import { DEFAULT_MARKDOWN_RULES } from './types';

// Re-export types for convenience
import { jsx as _jsx } from 'react/jsx-runtime';
export { MarkdownElementType, DEFAULT_MARKDOWN_RULES } from './types';
const NativeMarkdownView = requireNativeComponent('MarkdownView');
export const MarkdownView = (props) => {
  const { onNativeSizeChange, markdownRules } = props;
  const [nativeHeight, setNativeHeight] = useState(0);

  // Merge user rules with defaults
  const finalRules = useMemo(() => {
    if (!markdownRules) {
      return DEFAULT_MARKDOWN_RULES;
    }
    return {
      ...DEFAULT_MARKDOWN_RULES,
      ...markdownRules,
    };
  }, [markdownRules]);

  // Serialize rules to JSON for native modules
  const rulesJson = useMemo(() => {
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
  const handleNativeSizeChange = useCallback(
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
  const nativeView = /*#__PURE__*/ _jsx(NativeMarkdownView, {
    ...mergedProps,
    style: [dynamicStyle, props.style],
    onNativeSizeChange: handleNativeSizeChange,
  });
  return nativeView;
};
//# sourceMappingURL=index.js.map
