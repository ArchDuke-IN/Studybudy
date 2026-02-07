package com.univital.app.ui.components

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.offset
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.univital.app.ui.theme.Black

@Composable
fun NeoButton(
    text: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    backgroundColor: Color = Color.White,
    textColor: Color = Black,
    shadowOffset: Dp = 4.dp
) {
    val interactionSource = remember { MutableInteractionSource() }
    val isPressed by interactionSource.collectIsPressedAsState()

    val currentOffset = if (isPressed) 0.dp else shadowOffset

    Box(
        modifier = modifier
            .padding(bottom = shadowOffset, end = shadowOffset) // Reserve space for shadow
            .clickable(
                interactionSource = interactionSource,
                indication = null,
                onClick = onClick
            )
    ) {
        // Shadow layer
        if (!isPressed) {
            Box(
                modifier = Modifier
                    .matchParentSize()
                    .offset(x = shadowOffset, y = shadowOffset)
                    .background(Black)
            )
        }

        // Content layer
        Box(
            modifier = Modifier
                .offset(
                    x = if (isPressed) shadowOffset else 0.dp,
                    y = if (isPressed) shadowOffset else 0.dp
                )
                .background(backgroundColor)
                .border(BorderStroke(2.dp, Black))
                .padding(horizontal = 24.dp, vertical = 12.dp)
        ) {
            Text(
                text = text.uppercase(),
                color = textColor,
                fontWeight = FontWeight.Bold
            )
        }
    }
}
