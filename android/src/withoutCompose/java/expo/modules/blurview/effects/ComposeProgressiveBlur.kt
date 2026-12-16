package expo.modules.blurview.effects

import android.graphics.RenderEffect
import expo.modules.blurview.enums.ProgressiveBlurEdge

/** Stands in for `src/compose` when the app hasn't opted in to Compose 1.13. */
@Suppress("UNUSED_PARAMETER")
internal object ComposeProgressiveBlur {
  const val IS_AVAILABLE = false

  fun createRenderEffect(
    edge: ProgressiveBlurEdge,
    radiusDp: Float,
    startOffset: Float,
    width: Int,
    height: Int,
    density: Float
  ): RenderEffect? = null
}
