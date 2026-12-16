import UIKit

final class BlurEffectView: UIVisualEffectView {
  var intensity: Double = 0.5 {
    didSet {
      intensity = max(0.01, min(1, intensity))
      if intensity != oldValue { applyEffect() }
    }
  }

  var tint: TintStyle = .default {
    didSet { visualEffect = UIBlurEffect(style: tint.toBlurEffectStyle()) }
  }

  private var visualEffect: UIVisualEffect = UIBlurEffect(style: TintStyle.default.toBlurEffectStyle()) {
    didSet { applyEffect() }
  }

  private var animator: UIViewPropertyAnimator?

  init() {
    super.init(effect: nil)
    // Entering the background finishes the paused animator, leaving the effect at full strength.
    NotificationCenter.default.addObserver(
      self,
      selector: #selector(applyEffect),
      name: UIApplication.willEnterForegroundNotification,
      object: nil
    )
  }

  required init?(coder aDecoder: NSCoder) { nil }

  deinit {
    animator?.stopAnimation(true)
  }

  override func didMoveToWindow() {
    super.didMoveToWindow()
    applyEffect()
  }

  @objc private func applyEffect() {
    guard window != nil else { return }

    if isDetoxPresent() {
      effect = intensity > 0 ? visualEffect : nil
      return
    }

    // Views often mount while animations are disabled, such as during a screen push. The animator
    // would then jump to the full effect instead of pausing at `intensity`.
    let animationsWereEnabled = UIView.areAnimationsEnabled
    UIView.setAnimationsEnabled(true)
    defer { UIView.setAnimationsEnabled(animationsWereEnabled) }

    effect = nil
    animator?.stopAnimation(true)
    animator = UIViewPropertyAnimator(duration: 1, curve: .linear) { [unowned self] in
      self.effect = visualEffect
    }
    animator?.fractionComplete = CGFloat(intensity)
  }
}

private func isDetoxPresent() -> Bool {
  let args = ProcessInfo.processInfo.arguments
  return args.contains("-detoxServer") && args.contains("-detoxSessionId")
}
