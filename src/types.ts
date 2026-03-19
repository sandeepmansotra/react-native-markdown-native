import { TextStyle } from 'react-native';

/**
 * All supported markdown element types
 */
export enum MarkdownElementType {
  // Headers
  HEADING1 = 'heading1',
  HEADING2 = 'heading2',
  HEADING3 = 'heading3',
  HEADING4 = 'heading4',
  HEADING5 = 'heading5',
  HEADING6 = 'heading6',

  // Text blocks
  PARAGRAPH = 'paragraph',
  BLOCKQUOTE = 'blockquote',

  // Lists
  LIST = 'list',
  LIST_ITEM = 'listItem',
  ORDERED_LIST = 'orderedList',
  ORDERED_LIST_ITEM = 'orderedListItem',

  // Code
  CODE_INLINE = 'codeInline',
  CODE_BLOCK = 'codeBlock',

  // Inline styles
  STRONG = 'strong',
  EM = 'em',
  STRIKETHROUGH = 'strikethrough',
  LINK = 'link',

  // Other
  HR = 'hr',
}

/**
 * Style definition for a markdown element
 * Extends React Native TextStyle with additional custom properties
 */
export interface MarkdownElementStyle extends TextStyle {
  // Additional spacing properties
  marginTop?: number;
  marginBottom?: number;
  marginLeft?: number;
  marginRight?: number;
  paddingTop?: number;
  paddingBottom?: number;
  paddingLeft?: number;
  paddingRight?: number;
  padding?: number;

  // List-specific properties
  bulletIndent?: number;
  listLeftInset?: number;

  // Blockquote-specific properties (these overlap with View styles)
  borderLeftWidth?: number;
  borderLeftColor?: string;

  // Code block-specific properties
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
export const DEFAULT_MARKDOWN_RULES: MarkdownRules = {
  [MarkdownElementType.HEADING1]: {
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 8,
    marginBottom: 4,
  },
  [MarkdownElementType.HEADING2]: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 8,
    marginBottom: 4,
  },
  [MarkdownElementType.HEADING3]: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 8,
    marginBottom: 4,
  },
  [MarkdownElementType.HEADING4]: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 8,
    marginBottom: 4,
  },
  [MarkdownElementType.HEADING5]: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 8,
    marginBottom: 4,
  },
  [MarkdownElementType.HEADING6]: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 8,
    marginBottom: 4,
  },
  [MarkdownElementType.PARAGRAPH]: {
    marginBottom: 12,
  },
  [MarkdownElementType.BLOCKQUOTE]: {
    marginLeft: 16,
    marginTop: 8,
    marginBottom: 8,
    paddingLeft: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#CCCCCC',
    fontStyle: 'italic',
    color: '#666666',
  },
  [MarkdownElementType.LIST]: {
    marginTop: 8,
    marginBottom: 8,
  },
  [MarkdownElementType.LIST_ITEM]: {
    marginBottom: 4,
    listLeftInset: 10,
    bulletIndent: 20,
  },
  [MarkdownElementType.ORDERED_LIST]: {
    marginTop: 8,
    marginBottom: 8,
  },
  [MarkdownElementType.ORDERED_LIST_ITEM]: {
    marginBottom: 4,
    listLeftInset: 10,
    bulletIndent: 20,
  },
  [MarkdownElementType.CODE_INLINE]: {
    fontFamily: 'Menlo, Monaco, Courier New, monospace',
    backgroundColor: '#F5F5F5',
    paddingLeft: 4,
    paddingRight: 4,
    paddingTop: 2,
    paddingBottom: 2,
    borderRadius: 3,
  },
  [MarkdownElementType.CODE_BLOCK]: {
    fontFamily: 'Menlo, Monaco, Courier New, monospace',
    backgroundColor: '#F5F5F5',
    padding: 12,
    borderRadius: 4,
    marginTop: 8,
    marginBottom: 8,
  },
  [MarkdownElementType.STRONG]: {
    fontWeight: 'bold',
  },
  [MarkdownElementType.EM]: {
    fontStyle: 'italic',
  },
  [MarkdownElementType.STRIKETHROUGH]: {
    textDecorationLine: 'line-through',
  },
  [MarkdownElementType.LINK]: {
    color: '#007AFF',
    textDecorationLine: 'underline',
  },
  [MarkdownElementType.HR]: {
    marginTop: 16,
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#CCCCCC',
  },
};
