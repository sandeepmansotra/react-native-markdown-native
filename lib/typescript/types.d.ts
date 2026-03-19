import { TextStyle } from 'react-native';
/**
 * All supported markdown element types
 */
export declare enum MarkdownElementType {
  HEADING1 = 'heading1',
  HEADING2 = 'heading2',
  HEADING3 = 'heading3',
  HEADING4 = 'heading4',
  HEADING5 = 'heading5',
  HEADING6 = 'heading6',
  PARAGRAPH = 'paragraph',
  BLOCKQUOTE = 'blockquote',
  LIST = 'list',
  LIST_ITEM = 'listItem',
  ORDERED_LIST = 'orderedList',
  ORDERED_LIST_ITEM = 'orderedListItem',
  CODE_INLINE = 'codeInline',
  CODE_BLOCK = 'codeBlock',
  STRONG = 'strong',
  EM = 'em',
  STRIKETHROUGH = 'strikethrough',
  LINK = 'link',
  HR = 'hr',
}
/**
 * Style definition for a markdown element
 * Extends React Native TextStyle with additional custom properties
 */
export interface MarkdownElementStyle extends TextStyle {
  marginTop?: number;
  marginBottom?: number;
  marginLeft?: number;
  marginRight?: number;
  paddingTop?: number;
  paddingBottom?: number;
  paddingLeft?: number;
  paddingRight?: number;
  padding?: number;
  bulletIndent?: number;
  listLeftInset?: number;
  borderLeftWidth?: number;
  borderLeftColor?: string;
  backgroundColor?: string;
  borderRadius?: number;
  borderWidth?: number;
  borderColor?: string;
  borderBottomWidth?: number;
  borderBottomColor?: string;
}
/**
 * Complete rules configuration for all markdown elements
 */
export type MarkdownRules = Partial<{
  [MarkdownElementType.HEADING1]: MarkdownElementStyle;
  [MarkdownElementType.HEADING2]: MarkdownElementStyle;
  [MarkdownElementType.HEADING3]: MarkdownElementStyle;
  [MarkdownElementType.HEADING4]: MarkdownElementStyle;
  [MarkdownElementType.HEADING5]: MarkdownElementStyle;
  [MarkdownElementType.HEADING6]: MarkdownElementStyle;
  [MarkdownElementType.PARAGRAPH]: MarkdownElementStyle;
  [MarkdownElementType.BLOCKQUOTE]: MarkdownElementStyle;
  [MarkdownElementType.LIST]: MarkdownElementStyle;
  [MarkdownElementType.LIST_ITEM]: MarkdownElementStyle;
  [MarkdownElementType.ORDERED_LIST]: MarkdownElementStyle;
  [MarkdownElementType.ORDERED_LIST_ITEM]: MarkdownElementStyle;
  [MarkdownElementType.CODE_INLINE]: MarkdownElementStyle;
  [MarkdownElementType.CODE_BLOCK]: MarkdownElementStyle;
  [MarkdownElementType.STRONG]: MarkdownElementStyle;
  [MarkdownElementType.EM]: MarkdownElementStyle;
  [MarkdownElementType.STRIKETHROUGH]: MarkdownElementStyle;
  [MarkdownElementType.LINK]: MarkdownElementStyle;
  [MarkdownElementType.HR]: MarkdownElementStyle;
}>;
/**
 * Default markdown rules that match the current behavior
 * These ensure consistent rendering across iOS and Android
 */
export declare const DEFAULT_MARKDOWN_RULES: MarkdownRules;
//# sourceMappingURL=types.d.ts.map
