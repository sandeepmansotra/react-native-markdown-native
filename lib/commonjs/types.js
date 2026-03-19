'use strict';

Object.defineProperty(exports, '__esModule', {
  value: true,
});
exports.MarkdownElementType = exports.DEFAULT_MARKDOWN_RULES = void 0;
/**
 * All supported markdown element types
 */
let MarkdownElementType = (exports.MarkdownElementType =
  /*#__PURE__*/ (function (MarkdownElementType) {
    // Headers
    MarkdownElementType['HEADING1'] = 'heading1';
    MarkdownElementType['HEADING2'] = 'heading2';
    MarkdownElementType['HEADING3'] = 'heading3';
    MarkdownElementType['HEADING4'] = 'heading4';
    MarkdownElementType['HEADING5'] = 'heading5';
    MarkdownElementType['HEADING6'] = 'heading6';
    // Text blocks
    MarkdownElementType['PARAGRAPH'] = 'paragraph';
    MarkdownElementType['BLOCKQUOTE'] = 'blockquote';
    // Lists
    MarkdownElementType['LIST'] = 'list';
    MarkdownElementType['LIST_ITEM'] = 'listItem';
    MarkdownElementType['ORDERED_LIST'] = 'orderedList';
    MarkdownElementType['ORDERED_LIST_ITEM'] = 'orderedListItem';
    // Code
    MarkdownElementType['CODE_INLINE'] = 'codeInline';
    MarkdownElementType['CODE_BLOCK'] = 'codeBlock';
    // Inline styles
    MarkdownElementType['STRONG'] = 'strong';
    MarkdownElementType['EM'] = 'em';
    MarkdownElementType['STRIKETHROUGH'] = 'strikethrough';
    MarkdownElementType['LINK'] = 'link';
    // Other
    MarkdownElementType['HR'] = 'hr';
    return MarkdownElementType;
  })({}));
/**
 * Style definition for a markdown element
 * Extends React Native TextStyle with additional custom properties
 */
/**
 * Complete rules configuration for all markdown elements
 */
/**
 * Default markdown rules that match the current behavior
 * These ensure consistent rendering across iOS and Android
 */
const DEFAULT_MARKDOWN_RULES = (exports.DEFAULT_MARKDOWN_RULES = {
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
});
//# sourceMappingURL=types.js.map
