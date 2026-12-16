package expo.modules.blurview.effects

import android.graphics.RenderEffect
import android.os.Build
import androidx.annotation.RequiresApi
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.TileMode
import androidx.compose.ui.graphics.blur.BlurRadiusSpec
import androidx.compose.ui.graphics.blur.BlurStop
import androidx.compose.ui.unit.Density
import androidx.compose.ui.unit.dp
import expo.modules.blurview.enums.ProgressiveBlurEdge

/** Jetpack Compose's progressive blur (Compose UI 1.13+), as an effect any view can carry. */
internal object ComposeProgressiveBlur {
  const val IS_AVAILABLE = true

  @RequiresApi(Build.VERSION_CODES.TIRAMISU)
  fun createRenderEffect(
    edge: ProgressiveBlurEdge,
    radiusDp: Float,
    startOffset: Float,
    width: Int,
    height: Int,
    density: Float
  ): RenderEffect? {
    val effect = radiusSpec(edge, radiusDp, startOffset).createRenderEffect(
      size = Size(width.toFloat(), height.toFloat()),
      density = Density(density),
      edgeTreatment = TileMode.Clamp
    )
    return if (effect.isSupported()) effect.asAndroidRenderEffect() else null
  }

  private fun radiusSpec(
    edge: ProgressiveBlurEdge,
    radiusDp: Float,
    startOffset: Float
  ): BlurRadiusSpec {
    val full = radiusDp.dp
    val clear = if (startOffset >= 1f) full else 0.dp
    val stops = when (edge) {
      ProgressiveBlurEdge.TOP, ProgressiveBlurEdge.LEFT -> listOf(
        BlurStop(0f, full),
        BlurStop(startOffset, full),
        BlurStop(1f, clear)
      )
      ProgressiveBlurEdge.BOTTOM, ProgressiveBlurEdge.RIGHT -> listOf(
        BlurStop(0f, clear),
        BlurStop(1f - startOffset, full),
        BlurStop(1f, full)
      )
    }
    return when (edge) {
      ProgressiveBlurEdge.TOP, ProgressiveBlurEdge.BOTTOM -> BlurRadiusSpec.verticalGradient(stops)
      ProgressiveBlurEdge.LEFT, ProgressiveBlurEdge.RIGHT -> BlurRadiusSpec.horizontalGradient(stops)
    }
  }
}
