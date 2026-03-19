import React, { useState, useCallback, useMemo } from 'react';
import {
  requireNativeComponent,
  ViewProps,
  NativeSyntheticEvent,
} from 'react-native';
import { MarkdownRules, DEFAULT_MARKDOWN_RULES } from './types';

export type NativeMarkdownSizeEvent = {
  width: number;
  height: number;
};

export interface NativeMarkdownViewProps extends ViewProps {
  markdownText: string;
  markdownFontSize?: number;
  markdownColor?: string;
  markdownFontFamily?: string;
  markdownSelectionColor?: string;
  markdownScrollEnabled?: boolean;
  markdownSelectable?: boolean;
  // Customization props (deprecated - use markdownRules instead)
  markdownLinkColor?: string;
  markdownLineSpacing?: number;
  markdownParagraphSpacing?: number;
  markdownBulletIndent?: number;
  // List styling props (deprecated - use markdownRules instead)
  markdownListLeftInset?: number; // Left margin for bullets
  markdownListSpacingBefore?: number; // Space above list section
  markdownListSpacingAfter?: number; // Space below list section
  // New rules-based styling system
  markdownRules?: MarkdownRules;
  // Serialized rules for native (internal use)
  markdownRulesJson?: string;
  onNativeSizeChange?: (
    event: NativeSyntheticEvent<NativeMarkdownSizeEvent>
  ) => void;
}

// Re-export types for convenience
export type { MarkdownRules, MarkdownElementStyle } from './types';
export { MarkdownElementType, DEFAULT_MARKDOWN_RULES } from './types';

const NativeMarkdownView =
  requireNativeComponent<NativeMarkdownViewProps>('MarkdownView');

export const MarkdownView: React.FC<NativeMarkdownViewProps> = (props) => {
  const { onNativeSizeChange, markdownRules } = props;
  const [nativeHeight, setNativeHeight] = useState<number>(0);

  // Merge user rules with defaults
  const finalRules = useMemo(() => {
    if (!markdownRules) {
      return DEFAULT_MARKDOWN_RULES;
    }
    return { ...DEFAULT_MARKDOWN_RULES, ...markdownRules };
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
    (event: NativeSyntheticEvent<NativeMarkdownSizeEvent>) => {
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

  const nativeView = (
    <NativeMarkdownView
      {...mergedProps}
      style={[dynamicStyle, props.style]}
      onNativeSizeChange={handleNativeSizeChange}
    />
  );

  return nativeView;
};
