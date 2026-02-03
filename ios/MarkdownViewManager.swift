import Foundation
import React

@objc(MarkdownViewManager)
class MarkdownViewManager: RCTViewManager {

  override func view() -> UIView! {
    if #available(iOS 15.0, *) {
      return MarkdownView()
    } else {
      let label = UILabel()
      label.text = "Markdown requires iOS 15+"
      return label
    }
  }

  override static func requiresMainQueueSetup() -> Bool {
    return true
  }
}
