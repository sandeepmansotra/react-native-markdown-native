import UIKit
import React

@available(iOS 15.0, *)
class MarkdownView: UITextView {
    
    @objc var onNativeSizeChange: RCTDirectEventBlock?
    
    @objc var markdownText: String = "" {
        didSet { renderContent() }
    }
    
    @objc var markdownFontSize: CGFloat = 16.0 {
        didSet { renderContent() }
    }
    
    @objc var markdownColor: String = "" {
        didSet { renderContent() }
    }
    
    @objc var markdownFontFamily: String = "" {
        didSet { renderContent() }
    }
    
    @objc var markdownSelectionColor: String = "" {
        didSet { updateSelectionColor() }
    }
    
    @objc var markdownScrollEnabled: Bool = false {
        didSet { self.isScrollEnabled = markdownScrollEnabled }
    }
    
    @objc var markdownSelectable: Bool = true {
        didSet { self.isSelectable = markdownSelectable }
    }
    
    // Customization props
    @objc var markdownLinkColor: String = "" {
        didSet { 
            renderContent()
            updateLinkAttributes()
        }
    }
    
    @objc var markdownLineSpacing: CGFloat = 0.0 {
        didSet { renderContent() }
    }
    
    @objc var markdownParagraphSpacing: CGFloat = 0.0 {
        didSet { renderContent() }
    }
    
    @objc var markdownBulletIndent: CGFloat = 0.0 {
        didSet { renderContent() }
    }
    
    // List styling props
    @objc var markdownListLeftInset: CGFloat = 0.0 {
        didSet { renderContent() }
    }
    
    @objc var markdownListSpacingBefore: CGFloat = 0.0 {
        didSet { renderContent() }
    }
    
    @objc var markdownListSpacingAfter: CGFloat = 0.0 {
        didSet { renderContent() }
    }
    
    // MARK: - Initialization
    
    override init(frame: CGRect, textContainer: NSTextContainer?) {
        super.init(frame: frame, textContainer: textContainer)
        setupView()
    }
    
    required init?(coder: NSCoder) {
        super.init(coder: coder)
        setupView()
    }
    
    private func setupView() {
        self.backgroundColor = .clear
        self.isEditable = false
        self.isScrollEnabled = false
        self.isSelectable = true
        self.textContainerInset = .zero
        self.textContainer.lineFragmentPadding = 0
        self.clipsToBounds = false
        
        self.clipsToBounds = false
        
        self.dataDetectorTypes = [.link]
        self.isUserInteractionEnabled = true
        updateLinkAttributes()
    }
    
    private func updateLinkAttributes() {
        let linkColor = resolveColor(markdownLinkColor) ?? UIColor.systemBlue
        self.linkTextAttributes = [
            .foregroundColor: linkColor,
            .underlineStyle: NSUnderlineStyle.single.rawValue
        ]
    }
    
    // MARK: - Rendering
    
    private func renderContent() {
        guard !markdownText.isEmpty else {
            self.attributedText = nil
            notifySizeChange()
            return
        }
        
        }
        
        let textColor = resolveColor(markdownColor) ?? UIColor.black
        let fontSize = markdownFontSize > 0 ? markdownFontSize : 16.0
        let font = resolveFont(markdownFontFamily, size: fontSize)
        let boldFont = UIFont.boldSystemFont(ofSize: fontSize)
        let italicFont = UIFont.italicSystemFont(ofSize: fontSize)
        
        let italicFont = UIFont.italicSystemFont(ofSize: fontSize)
        
        let attributedString = parseMarkdownManually(
            markdownText,
            font: font,
            boldFont: boldFont,
            italicFont: italicFont,
            color: textColor,
            fontSize: fontSize
        )
        
        self.attributedText = attributedString
        self.textColor = textColor
        
        updateSelectionColor()
        
        updateSelectionColor()
        
        self.setNeedsLayout()
        self.layoutIfNeeded()
        notifySizeChange()
    }
    
    private func parseMarkdownManually(_ text: String, font: UIFont, boldFont: UIFont, italicFont: UIFont, color: UIColor, fontSize: CGFloat) -> NSAttributedString {
        let result = NSMutableAttributedString()
        
        let result = NSMutableAttributedString()
        
        let lines = text.components(separatedBy: "\n")
        
        for (index, line) in lines.enumerated() {
            let isEmpty = line.trimmingCharacters(in: .whitespaces).isEmpty
            let isListItem = isListLine(line)
            
            let isPrevNonEmptyLineList = isPrevNonEmptyList(lines: lines, currentIndex: index)
            
            if isEmpty {
                if index < lines.count - 1 {
                    result.append(NSAttributedString(string: "\n"))
                }
                continue
            }
            
            }
            
            var spacingAfter: CGFloat = markdownParagraphSpacing
            
            if !isListItem && isNextNonEmptyLineList {
                spacingAfter = markdownListSpacingBefore
            } else if isListItem && !isNextNonEmptyLineList {
                spacingAfter = markdownListSpacingAfter
            } else if isListItem && isNextNonEmptyLineList {
                spacingAfter = markdownParagraphSpacing
            }
            
            let processedLine = processLine(
                line, 
                font: font, 
                boldFont: boldFont, 
                italicFont: italicFont, 
                color: color, 
                fontSize: fontSize,
                spacingBefore: 0,
                spacingAfter: spacingAfter
            )
            result.append(processedLine)
            
            result.append(processedLine)
            
            if index < lines.count - 1 {
                result.append(NSAttributedString(string: "\n"))
            }
        }
        
        return result
    }
    
    private func isNextNonEmptyList(lines: [String], currentIndex: Int) -> Bool {
        for i in (currentIndex + 1)..<lines.count {
            let line = lines[i].trimmingCharacters(in: .whitespaces)
            if !line.isEmpty {
                return isListLine(lines[i])
            }
        }
        return false
    }
    
    private func isPrevNonEmptyList(lines: [String], currentIndex: Int) -> Bool {
        for i in stride(from: currentIndex - 1, through: 0, by: -1) {
            let line = lines[i].trimmingCharacters(in: .whitespaces)
            if !line.isEmpty {
                return isListLine(lines[i])
            }
        }
        return false
    }
    
    private func isListLine(_ line: String) -> Bool {
    private func isListLine(_ line: String) -> Bool {
        if line.range(of: "^\\d+\\.\\s+", options: .regularExpression) != nil {
            return true
        }
        if line.range(of: "^[-*+]\\s+", options: .regularExpression) != nil {
            return true
        }
        return false
    }
    
    private func processLine(_ line: String, font: UIFont, boldFont: UIFont, italicFont: UIFont, color: UIColor, fontSize: CGFloat, spacingBefore: CGFloat, spacingAfter: CGFloat) -> NSAttributedString {
        var text = line
        
    private func processLine(_ line: String, font: UIFont, boldFont: UIFont, italicFont: UIFont, color: UIColor, fontSize: CGFloat, spacingBefore: CGFloat, spacingAfter: CGFloat) -> NSAttributedString {
        var text = line
        
        let baseParagraphStyle = NSMutableParagraphStyle()
        baseParagraphStyle.lineSpacing = markdownLineSpacing
        baseParagraphStyle.paragraphSpacing = spacingAfter
        baseParagraphStyle.paragraphSpacingBefore = spacingBefore
        
        var attributes: [NSAttributedString.Key: Any] = [
            .font: font,
            .foregroundColor: color,
            .paragraphStyle: baseParagraphStyle
        ]
        
            .paragraphStyle: baseParagraphStyle
        ]
        
        if let headerMatch = text.range(of: "^#{1,6}\\s+", options: .regularExpression) {
            let headerLevel = text[headerMatch].filter { $0 == "#" }.count
            text = String(text[headerMatch.upperBound...])
            
            let headerSize: CGFloat
            switch headerLevel {
            case 1: headerSize = fontSize * 2.0
            case 2: headerSize = fontSize * 1.5
            case 3: headerSize = fontSize * 1.25
            case 4: headerSize = fontSize * 1.1
            default: headerSize = fontSize
            }
            
            let headerParagraph = NSMutableParagraphStyle()
            headerParagraph.paragraphSpacingBefore = 8
            headerParagraph.paragraphSpacing = 4
            
            attributes[.font] = UIFont.boldSystemFont(ofSize: headerSize)
            attributes[.paragraphStyle] = headerParagraph
            
            return applyInlineFormatting(to: text, baseAttributes: attributes, boldFont: UIFont.boldSystemFont(ofSize: headerSize), italicFont: UIFont.italicSystemFont(ofSize: headerSize))
        }
        
            return applyInlineFormatting(to: text, baseAttributes: attributes, boldFont: UIFont.boldSystemFont(ofSize: headerSize), italicFont: UIFont.italicSystemFont(ofSize: headerSize))
        }
        
        if let listMatch = text.range(of: "^\\d+\\.\\s+", options: .regularExpression) {
            let prefix = String(text[listMatch])
            let content = String(text[listMatch.upperBound...])
            
            let content = String(text[listMatch.upperBound...])
            
            let prefixSize = (prefix as NSString).size(withAttributes: [.font: font])
            let bulletIndent = markdownBulletIndent > 0 ? markdownBulletIndent : prefixSize.width
            let leftInset = markdownListLeftInset
            
            let listParagraph = NSMutableParagraphStyle()
            listParagraph.headIndent = leftInset + bulletIndent
            listParagraph.firstLineHeadIndent = leftInset
            listParagraph.paragraphSpacing = spacingAfter
            listParagraph.paragraphSpacingBefore = spacingBefore
            listParagraph.lineSpacing = markdownLineSpacing
            
            attributes[.paragraphStyle] = listParagraph
            
            let result = NSMutableAttributedString(string: prefix, attributes: attributes)
            result.append(applyInlineFormatting(to: content, baseAttributes: attributes, boldFont: boldFont, italicFont: italicFont))
            return result
        }
        
        }
        
        if let bulletMatch = text.range(of: "^[-*+]\\s+", options: .regularExpression) {
            let content = String(text[bulletMatch.upperBound...])
            
            let content = String(text[bulletMatch.upperBound...])
            
            let bulletPrefix = "• "
            
            let bulletSize = (bulletPrefix as NSString).size(withAttributes: [.font: font])
            let bulletIndent = markdownBulletIndent > 0 ? markdownBulletIndent : bulletSize.width
            let leftInset = markdownListLeftInset
            
            let bulletParagraph = NSMutableParagraphStyle()
            bulletParagraph.headIndent = leftInset + bulletIndent
            bulletParagraph.firstLineHeadIndent = leftInset
            bulletParagraph.paragraphSpacing = spacingAfter
            bulletParagraph.paragraphSpacingBefore = spacingBefore
            bulletParagraph.lineSpacing = markdownLineSpacing
            
            attributes[.paragraphStyle] = bulletParagraph
            
            let result = NSMutableAttributedString(string: bulletPrefix, attributes: attributes)
            result.append(applyInlineFormatting(to: content, baseAttributes: attributes, boldFont: boldFont, italicFont: italicFont))
            return result
        }
        
            return result
        }
        
        return applyInlineFormatting(to: text, baseAttributes: attributes, boldFont: boldFont, italicFont: italicFont)
    }
    
    private func applyInlineFormatting(to text: String, baseAttributes: [NSAttributedString.Key: Any], boldFont: UIFont, italicFont: UIFont) -> NSAttributedString {
        let result = NSMutableAttributedString(string: text, attributes: baseAttributes)
        
    private func applyInlineFormatting(to text: String, baseAttributes: [NSAttributedString.Key: Any], boldFont: UIFont, italicFont: UIFont) -> NSAttributedString {
        let result = NSMutableAttributedString(string: text, attributes: baseAttributes)
        
        applyLinkPattern(to: result, baseAttributes: baseAttributes)
        
        applyPattern("\\*\\*(.+?)\\*\\*|__(.+?)__", to: result, attribute: .font, value: boldFont)
        
        applyPattern("(?<!\\*)\\*(?!\\*)(.+?)(?<!\\*)\\*(?!\\*)|(?<!_)_(?!_)(.+?)(?<!_)_(?!_)", to: result, attribute: .font, value: italicFont)
        
        if let monoFont = UIFont(name: "Menlo", size: (baseAttributes[.font] as? UIFont)?.pointSize ?? 16) {
            applyPattern("`(.+?)`", to: result, attribute: .font, value: monoFont)
        }
        
        return result
    }
    
    private func applyLinkPattern(to attributedString: NSMutableAttributedString, baseAttributes: [NSAttributedString.Key: Any]) {
    private func applyLinkPattern(to attributedString: NSMutableAttributedString, baseAttributes: [NSAttributedString.Key: Any]) {
        let linkPattern = "\\[([^\\]]+)\\]\\(([^)]+)\\)"
        guard let regex = try? NSRegularExpression(pattern: linkPattern, options: []) else { return }
        
        let fullRange = NSRange(location: 0, length: attributedString.length)
        let matches = regex.matches(in: attributedString.string, options: [], range: fullRange)
        
        let fullRange = NSRange(location: 0, length: attributedString.length)
        let matches = regex.matches(in: attributedString.string, options: [], range: fullRange)
        
        let linkColor = resolveColor(markdownLinkColor) ?? UIColor.systemBlue
        
        for match in matches.reversed() {
            guard match.numberOfRanges >= 3 else { continue }
            
            let textRange = match.range(at: 1)
            let urlRange = match.range(at: 2)
            
            guard textRange.location != NSNotFound, urlRange.location != NSNotFound else { continue }
            
            let linkText = (attributedString.string as NSString).substring(with: textRange)
            let urlString = (attributedString.string as NSString).substring(with: urlRange)
            
            let linkText = (attributedString.string as NSString).substring(with: textRange)
            let urlString = (attributedString.string as NSString).substring(with: urlRange)
            
            var linkAttributes = baseAttributes
            linkAttributes[.foregroundColor] = linkColor
            linkAttributes[.underlineStyle] = NSUnderlineStyle.single.rawValue
            
            if let url = URL(string: urlString) {
                linkAttributes[.link] = url
            }
            
            let formattedLink = NSAttributedString(string: linkText, attributes: linkAttributes)
            
            let formattedLink = NSAttributedString(string: linkText, attributes: linkAttributes)
            
            attributedString.replaceCharacters(in: match.range, with: formattedLink)
        }
    }
    
    private func applyPattern(_ pattern: String, to attributedString: NSMutableAttributedString, attribute: NSAttributedString.Key, value: Any) {
        guard let regex = try? NSRegularExpression(pattern: pattern, options: []) else { return }
        
        let fullRange = NSRange(location: 0, length: attributedString.length)
        let matches = regex.matches(in: attributedString.string, options: [], range: fullRange)
        
        // Process in reverse to preserve ranges
        for match in matches.reversed() {
            // Find the actual content (first non-nil group)
            var contentRange: NSRange?
            for i in 1..<match.numberOfRanges {
                let range = match.range(at: i)
                if range.location != NSNotFound {
                    contentRange = range
                    break
                }
            }
            
            guard let actualContentRange = contentRange else { continue }
            
            // Get the content without markers
            let content = (attributedString.string as NSString).substring(with: actualContentRange)
            
            // Create new attributed string with the formatting
            var newAttributes = attributedString.attributes(at: actualContentRange.location, effectiveRange: nil)
            newAttributes[attribute] = value
            
            let formattedContent = NSAttributedString(string: content, attributes: newAttributes)
            
            // Replace the entire match (including markers) with just the formatted content
            attributedString.replaceCharacters(in: match.range, with: formattedContent)
        }
    }
    
    private func resolveColor(_ hex: String) -> UIColor? {
        guard !hex.isEmpty else { return nil }
        
        let start = hex.hasPrefix("#") ? hex.index(hex.startIndex, offsetBy: 1) : hex.startIndex
        let hexColor = String(hex[start...])
        
        guard hexColor.count == 6 || hexColor.count == 8 else { return nil }
        
        var hexNumber: UInt64 = 0
        guard Scanner(string: hexColor).scanHexInt64(&hexNumber) else { return nil }
        
        if hexColor.count == 6 {
            return UIColor(
                red: CGFloat((hexNumber & 0xff0000) >> 16) / 255,
                green: CGFloat((hexNumber & 0x00ff00) >> 8) / 255,
                blue: CGFloat(hexNumber & 0x0000ff) / 255,
                alpha: 1.0
            )
        } else {
            return UIColor(
                red: CGFloat((hexNumber & 0xff000000) >> 24) / 255,
                green: CGFloat((hexNumber & 0x00ff0000) >> 16) / 255,
                blue: CGFloat((hexNumber & 0x0000ff00) >> 8) / 255,
                alpha: CGFloat(hexNumber & 0x000000ff) / 255
            )
        }
    }
    
    private func resolveFont(_ familyName: String, size: CGFloat) -> UIFont {
        if !familyName.isEmpty, let customFont = UIFont(name: familyName, size: size) {
            return customFont
        }
        return UIFont.systemFont(ofSize: size)
    }
    
    private func updateSelectionColor() {
        if let color = resolveColor(markdownSelectionColor) {
            self.tintColor = color
        }
    }
    
    private var lastSize: CGSize = .zero
    
    override func layoutSubviews() {
        super.layoutSubviews()
        // Force size notification after layout
        DispatchQueue.main.async { [weak self] in
            self?.notifySizeChange()
        }
    }
    
    override func didMoveToWindow() {
        super.didMoveToWindow()
        // Trigger size calculation when view is added to window
        if window != nil {
            DispatchQueue.main.async { [weak self] in
                self?.notifySizeChange()
            }
        }
    }
    
    private func notifySizeChange() {
        var boundingWidth = self.bounds.width
        if boundingWidth <= 0 {
            boundingWidth = self.superview?.bounds.width ?? UIScreen.main.bounds.width
        }
        
        let size = self.sizeThatFits(CGSize(width: boundingWidth, height: .greatestFiniteMagnitude))
        
        let minHeight = markdownFontSize * 1.5
        let finalHeight = max(size.height, minHeight)
        
        if abs(finalHeight - lastSize.height) > 0.5 || abs(size.width - lastSize.width) > 0.5 {
            lastSize = CGSize(width: size.width, height: finalHeight)
            onNativeSizeChange?(["width": size.width, "height": finalHeight])
            self.invalidateIntrinsicContentSize()
        }
    }
    
    override var intrinsicContentSize: CGSize {
        var width = self.bounds.width
        if width <= 0 {
            width = self.superview?.bounds.width ?? UIScreen.main.bounds.width
        }
        let size = self.sizeThatFits(CGSize(width: width, height: .greatestFiniteMagnitude))
        let minHeight = markdownFontSize * 1.5
        return CGSize(width: size.width, height: max(size.height, minHeight))
    }
}


