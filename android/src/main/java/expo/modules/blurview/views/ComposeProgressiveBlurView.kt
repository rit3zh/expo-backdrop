package expo.modules.blurview.views

import android.content.Context
import android.os.Build
import android.util.Log
import expo.modules.blurview.effects.ComposeProgressiveBlur
import expo.modules.blurview.enums.ProgressiveBlurEdge
import expo.modules.kotlin.AppContext
import expo.modules.kotlin.views.ExpoView

class ComposeProgressiveBlurView(context: Context, appContext: AppContext) : ExpoView(context, appContext) {
  var edge: ProgressiveBlurEdge = ProgressiveBlurEdge.TOP

  var blurRadius: Float = DEFAULT_BLUR_RADIUS
    set(value) {
      field = value.coerceAtLeast(0f)
    }

  var startOffset: Float = 0f
    set(value) {
      field = value.coerceIn(0f, 1f)
    }

  init {
    // React Native parents don't clip their children, which would let the blur bleed past the view's
    // bounds. `Modifier.blur` clips by default too. The outline follows `borderRadius`.
    clipToOutline = true
  }

  override fun onSizeChanged(w: Int, h: Int, oldw: Int, oldh: Int) {
    super.onSizeChanged(w, h, oldw, oldh)
    applyBlurEffect()
  }

  override fun onMeasure(widthMeasureSpec: Int, heightMeasureSpec: Int) {
    setMeasuredDimension(
      MeasureSpec.getSize(widthMeasureSpec),
      MeasureSpec.getSize(heightMeasureSpec)
    )
  }

  override fun onLayout(changed: Boolean, l: Int, t: Int, r: Int, b: Int) = Unit

  fun applyBlurEffect() {
    if (Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU || !ComposeProgressiveBlur.IS_AVAILABLE) {
      if (blurRadius > 0f) warnUnsupported()
      return
    }

    setRenderEffect(
      if (blurRadius > 0f && width > 0 && height > 0) {
        ComposeProgressiveBlur.createRenderEffect(
          edge = edge,
          radiusDp = blurRadius,
          startOffset = startOffset,
          width = width,
          height = height,
          density = resources.displayMetrics.density
        )
      } else {
        null
      }
    )
  }

  companion object {
    const val DEFAULT_BLUR_RADIUS = 24f

    private const val TAG = "ExpoBackdrop"
    private var warnedUnsupported = false

    private fun warnUnsupported() {
      if (warnedUnsupported) return
      warnedUnsupported = true
      val reason = if (ComposeProgressiveBlur.IS_AVAILABLE) {
        "it requires Android 13 (API 33) and this device runs API ${Build.VERSION.SDK_INT}"
      } else {
        "Compose 1.13 isn't in this build. Add \"expo-backdrop\" to `plugins` in your app config " +
          "and run prebuild again"
      }
      Log.w(TAG, "ComposeProgressiveBlurView renders its content unblurred: $reason.")
    }
  }
}
