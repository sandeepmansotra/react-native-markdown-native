import React, { useState, useCallback } from 'react';
import {
  requireNativeComponent,
  ViewProps,
  NativeSyntheticEvent,
} from 'react-native';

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
  // Customization props
  markdownLinkColor?: string;
  markdownLineSpacing?: number;
  markdownParagraphSpacing?: number;
  markdownBulletIndent?: number;
  // List styling props
  markdownListLeftInset?: number; // Left margin for bullets
  markdownListSpacingBefore?: number; // Space above list section
  markdownListSpacingAfter?: number; // Space below list section
  onNativeSizeChange?: (
    event: NativeSyntheticEvent<NativeMarkdownSizeEvent>
  ) => void;
}

const NativeMarkdownView =
  requireNativeComponent<NativeMarkdownViewProps>('MarkdownView');

export const MarkdownView: React.FC<NativeMarkdownViewProps> = (props) => {
  const { onNativeSizeChange } = props;
  const [nativeHeight, setNativeHeight] = useState<number>(0);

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
