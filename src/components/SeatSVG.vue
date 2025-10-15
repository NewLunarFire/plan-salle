<template>
    <g @click="onClick($event, seat)">
        <circle v-if="seat.shape == 'circle'" :cx="seat.x" :cy="seat.y" r="10" :fill="seat.color" stroke="black">
            <animate
                ref="animate"
                attributeName="fill"
                begin="0s"
                dur="0.3s"
                :values="`${previousColor};${seat.color}`"
                repeatCount="1" />
        </circle>
        <rect v-if="seat.shape == 'square'" :x="seat.x - 10" :y="seat.y - 10" width="20" height="20" :fill="seat.color" stroke="black">
            <animate
                ref="animate"
                attributeName="fill"
                begin="0s"
                dur="0.3s"
                :values="`${previousColor};${seat.color}`"
                repeatCount="1" />
        </rect>
        <polygon v-if="seat.shape == 'hexagon'" :points="calculatePointsForHexagon(seat)" :fill="seat.color" stroke="black">
            <animate
                ref="animate"
                attributeName="fill"
                begin="0s"
                dur="0.3s"
                :values="`${previousColor};${seat.color}`"
                repeatCount="1" />
        </polygon>
        <polygon v-if="seat.shape == 'triangle'" :points="calculatePointsForTriangle(seat)" :fill="seat.color" stroke="black">
            <animate
                ref="animate"
                attributeName="fill"
                begin="0s"
                dur="0.3s"
                :values="`${previousColor};${seat.color}`"
                repeatCount="1" />
        </polygon>
        <text :x="seat.x" :y="seat.y" fill="white" text-anchor="middle" dominant-baseline="central" style="font-family: Calibri; font-size: 10px; pointer-events: none;">{{ seat.index }}</text>
    </g>
</template>

<script setup>
import { ref, useTemplateRef, watch } from 'vue'
import { colors, nextColor } from '@/utils/colors.js'
import { shapes, nextShape } from '@/utils/shapes.js'

const props = defineProps(['seat'])
const previousColor = ref()
const animate = useTemplateRef('animate');

watch(() => props.seat.color, (newColor, oldColor) => {
    previousColor.value = oldColor;
    animate.value.beginElement();
})

function onClick(event, seat)
{
    if(event.ctrlKey)
        changeShape(seat)
    else
        changeColor(event, seat)
}

function changeShape(seat)
{
    seat.shape = nextShape(seat.shape)
}

function changeColor(event, seat)
{
    seat.color = nextColor(seat.color);
}

function calculatePointsForHexagon(seat)
{
    const points = [...Array(6).keys()].map(i => (i * 2 * Math.PI / 6) + (Math.PI / 2)) // Angles
        .map(theta => ({
            x: seat.x + (10 * Math.cos(theta)),
            y: seat.y + (10 * Math.sin(theta))
        })) // Convert to cartesian coordinates
        .map(point => `${point.x},${point.y}`) 
        .join(" ") // Formatting

    return points
}

function calculatePointsForTriangle(seat)
{
    const p1 = {
        x: seat.x - 10,
        y: seat.y + 10
    }
    const p2 = {
        x: seat.x + 10,
        y: seat.y + 10
    }
    const p3 = {
        x: seat.x,
        y: seat.y - 10
    }

    const points = [p1, p2, p3]
        .map(point => `${point.x},${point.y}`) 
        .join(" ") // Formatting

    return points
}
</script>