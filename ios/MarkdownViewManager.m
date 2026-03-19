#import <React/RCTViewManager.h>

@interface RCT_EXTERN_MODULE(MarkdownViewManager, RCTViewManager)

RCT_EXPORT_VIEW_PROPERTY(markdownText, NSString)
RCT_EXPORT_VIEW_PROPERTY(markdownFontSize, CGFloat)
RCT_EXPORT_VIEW_PROPERTY(markdownColor, NSString)
RCT_EXPORT_VIEW_PROPERTY(markdownFontFamily, NSString)
RCT_EXPORT_VIEW_PROPERTY(markdownSelectionColor, NSString)
RCT_EXPORT_VIEW_PROPERTY(markdownScrollEnabled, BOOL)
RCT_EXPORT_VIEW_PROPERTY(markdownSelectable, BOOL)
// Customization props
RCT_EXPORT_VIEW_PROPERTY(markdownLinkColor, NSString)
RCT_EXPORT_VIEW_PROPERTY(markdownLineSpacing, CGFloat)
RCT_EXPORT_VIEW_PROPERTY(markdownParagraphSpacing, CGFloat)
RCT_EXPORT_VIEW_PROPERTY(markdownBulletIndent, CGFloat)
// List styling props
RCT_EXPORT_VIEW_PROPERTY(markdownListLeftInset, CGFloat)
RCT_EXPORT_VIEW_PROPERTY(markdownListSpacingBefore, CGFloat)
RCT_EXPORT_VIEW_PROPERTY(markdownListSpacingAfter, CGFloat)
// New rules-based styling system
RCT_EXPORT_VIEW_PROPERTY(markdownRulesJson, NSString)
RCT_EXPORT_VIEW_PROPERTY(onNativeSizeChange, RCTDirectEventBlock)

@end


