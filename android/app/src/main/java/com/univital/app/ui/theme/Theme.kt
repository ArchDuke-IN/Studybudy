package com.univital.app.ui.theme

import android.app.Activity
import android.os.Build
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.SideEffect
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalView
import androidx.core.view.WindowCompat

// Neobrutalism strictly uses light/vibrant colors typically
private val NeoColorScheme = lightColorScheme(
    primary = NeoGreen,
    secondary = NeoPink,
    tertiary = NeoYellow,
    background = OffWhite,
    surface = OffWhite,
    onPrimary = Black,
    onSecondary = Black,
    onTertiary = Black,
    onBackground = Black,
    onSurface = Black,
)

@Composable
fun UniVitalTheme(
    darkTheme: Boolean = isSystemInDarkTheme(), // Neobrutalism often forces specific look, but we'll keep param
    content: @Composable () -> Unit
) {
    // For this style, we might ignore dark mode or have a specific high-contrast dark mode.
    // Given the PRD specifies "Light & Vibrant", we'll default to the NeoColorScheme.
    val colorScheme = NeoColorScheme

    val view = LocalView.current
    if (!view.isInEditMode) {
        SideEffect {
            val window = (view.context as Activity).window
            window.statusBarColor = colorScheme.primary.toArgb()
            WindowCompat.getInsetsController(window, view).isAppearanceLightStatusBars = true
        }
    }

    MaterialTheme(
        colorScheme = colorScheme,
        typography = Typography,
        content = content
    )
}
