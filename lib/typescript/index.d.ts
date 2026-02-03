import React from 'react';
import { ViewProps, NativeSyntheticEvent } from 'react-native';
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
  markdownLinkColor?: string;
  markdownLineSpacing?: number;
  markdownParagraphSpacing?: number;
  markdownBulletIndent?: number;
  markdownListLeftInset?: number;
  markdownListSpacingBefore?: number;
  markdownListSpacingAfter?: number;
  onNativeSizeChange?: (
    event: NativeSyntheticEvent<NativeMarkdownSizeEvent>
  ) => void;
}
export declare const MarkdownView: React.FC<NativeMarkdownViewProps>;
//# sourceMappingURL=index.d.ts.map
