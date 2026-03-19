import React from 'react';
import { ViewProps, NativeSyntheticEvent } from 'react-native';
import { MarkdownRules } from './types';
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
  markdownRules?: MarkdownRules;
  markdownRulesJson?: string;
  onNativeSizeChange?: (
    event: NativeSyntheticEvent<NativeMarkdownSizeEvent>
  ) => void;
}
export type { MarkdownRules, MarkdownElementStyle } from './types';
export { MarkdownElementType, DEFAULT_MARKDOWN_RULES } from './types';
export declare const MarkdownView: React.FC<NativeMarkdownViewProps>;
//# sourceMappingURL=index.d.ts.map
