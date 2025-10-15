<template>
    <v-group>
        <v-circle v-if="seat.shape === 'circle'" :config="{
            x: seat.x,
            y: seat.y,
            radius: 10,
            fill: seat.color,
            stroke: 'black'
        }"
        :data="seat"
        @click="onClick"
        />
        <v-rect v-if="seat.shape === 'square'" :config="{
            x: seat.x - 10,
            y: seat.y - 10,
            width: 20,
            height: 20,
            fill: seat.color,
            stroke: 'black'
        }"
        :data="seat"
        @click="onClick"
        />
        <v-regular-polygon v-if="seat.shape === 'hexagon'" :config="{
            x: seat.x,
            y: seat.y,
            sides: 6,
            radius: 10,
            fill: seat.color,
            stroke: 'black'
        }"
        :data="seat"
        @click="onClick"
        />
        
        <v-regular-polygon v-if="seat.shape === 'triangle'" :config="{
            x: seat.x,
            y: seat.y + 3,
            sides: 3,
            radius: 12.5,
            fill: seat.color,
            stroke: 'black'
        }"
        :data="seat"
        @click="onClick"
        />
        
        <v-text :config="{
            x: seat.x - 10,
            y: seat.y - 10,
            width: 20,
            height: 20,
            text: `${seat.index}`,
            fontSize: 10,
            fontFamily: 'Calibri',
            fill: 'white',
            align: 'center',
            verticalAlign: 'middle',
            listening: false
        }" />
    </v-group>
</template>

<script setup>
import { colors, nextColor } from '@/utils/colors.js'
import { shapes, nextShape } from '@/utils/shapes.js'

const props = defineProps(['seat'])

function onClick(event)
{
    if(event.evt.ctrlKey)
        changeShape(event.target.attrs.data);
    else
        changeColor(event, event.target.attrs.data);
}

function changeShape(seat)
{
    seat.shape = nextShape(seat.shape)
}

function changeColor(event, seat)
{
    const newColor = nextColor(seat.color)

    event.target.to({
        fill: newColor,
        duration: 0.3
    })

    seat.color = newColor
}
</script>