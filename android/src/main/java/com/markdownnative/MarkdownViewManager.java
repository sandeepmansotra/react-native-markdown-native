package com.markdownnative;

import com.facebook.react.common.MapBuilder;
import com.facebook.react.uimanager.SimpleViewManager;
import com.facebook.react.uimanager.ThemedReactContext;
import com.facebook.react.uimanager.annotations.ReactProp;
import java.util.Map;

public class MarkdownViewManager extends SimpleViewManager<MarkdownView> {

    public static final String REACT_CLASS = "MarkdownView";

    @Override
    public String getName() {
        return REACT_CLASS;
    }

    @Override
    public Map<String, Object> getExportedCustomDirectEventTypeConstants() {
        return MapBuilder.<String, Object>builder()
            .put("onNativeSizeChange", MapBuilder.of("registrationName", "onNativeSizeChange"))
            .build();
    }

    @Override
    protected MarkdownView createViewInstance(ThemedReactContext reactContext) {
        return new MarkdownView(reactContext);
    }

    @ReactProp(name = "markdownText")
    public void setMarkdownText(MarkdownView view, String text) {
        view.setMarkdownText(text);
    }
    
    @ReactProp(name = "markdownColor")
    public void setMarkdownColor(MarkdownView view, String color) {
        view.setMarkdownColor(color);
    }
    
    @ReactProp(name = "markdownFontSize")
    public void setMarkdownFontSize(MarkdownView view, float size) {
        view.setMarkdownFontSize(size);
    }
    
    @ReactProp(name = "markdownFontFamily")
    public void setMarkdownFontFamily(MarkdownView view, String fontFamily) {
        view.setMarkdownFontFamily(fontFamily);
    }

    @ReactProp(name = "markdownSelectionColor")
    public void setMarkdownSelectionColor(MarkdownView view, String color) {
        view.setMarkdownSelectionColor(color);
    }

    @ReactProp(name = "markdownSelectable")
    public void setMarkdownSelectable(MarkdownView view, boolean selectable) {
        view.setMarkdownSelectable(selectable);
    }

    @ReactProp(name = "markdownScrollEnabled")
    public void setMarkdownScrollEnabled(MarkdownView view, boolean scrollEnabled) {
        view.setMarkdownScrollEnabled(scrollEnabled);
    }

    // New customization props
    @ReactProp(name = "markdownLinkColor")
    public void setMarkdownLinkColor(MarkdownView view, String color) {
        view.setMarkdownLinkColor(color);
    }

    @ReactProp(name = "markdownLineSpacing", defaultFloat = 0f)
    public void setMarkdownLineSpacing(MarkdownView view, float spacing) {
        view.setMarkdownLineSpacing(spacing);
    }

    @ReactProp(name = "markdownParagraphSpacing", defaultFloat = 0f)
    public void setMarkdownParagraphSpacing(MarkdownView view, float spacing) {
        view.setMarkdownParagraphSpacing(spacing);
    }

    @ReactProp(name = "markdownBulletIndent", defaultFloat = 0f)
    public void setMarkdownBulletIndent(MarkdownView view, float indent) {
        view.setMarkdownBulletIndent(indent);
    }

    @ReactProp(name = "markdownListLeftInset", defaultFloat = 0f)
    public void setMarkdownListLeftInset(MarkdownView view, float inset) {
        view.setMarkdownListLeftInset(inset);
    }

    @ReactProp(name = "markdownListSpacingBefore", defaultFloat = 0f)
    public void setMarkdownListSpacingBefore(MarkdownView view, float spacing) {
        view.setMarkdownListSpacingBefore(spacing);
    }

    @ReactProp(name = "markdownListSpacingAfter", defaultFloat = 0f)
    public void setMarkdownListSpacingAfter(MarkdownView view, float spacing) {
        view.setMarkdownListSpacingAfter(spacing);
    }

    // New rules-based styling system
    @ReactProp(name = "markdownRulesJson")
    public void setMarkdownRulesJson(MarkdownView view, String rulesJson) {
        view.setMarkdownRulesJson(rulesJson);
    }
}

