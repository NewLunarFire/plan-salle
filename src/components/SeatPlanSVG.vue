<template>
    <svg viewBox="0 0 800 300" xmlns="http://www.w3.org/2000/svg" fill="grey">
    <!-- <text x="40" y="40">Hello World!</text> -->
    <image x="0" y="0" width="1974" height="2961"
        href="https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1974"
        transform="scale(0.5 0.2)"
    />
    <SeatSVG v-for="seat in seats" :seat="seat" />
    <path d="M18.665 6.5206c-.0006-1.7599-1.4418-3.1887-3.2216-3.1939-1.7798-.0051-3.2263 1.4154-3.2333 3.1753-.0071 1.7599 1.4279 3.1948 3.2077 3.2075 1.7797.0127 3.2324-1.4016 3.2471-3.1614M16.0187 9.6689l.1443 6.2776h7.2878v2.8863H16.9567v2.2368H27.8523l4.0407 9.9576 2.8141-.7216 1.1545 2.7419-5.4838 1.7318-4.5459-10.8956-11.6893.0722-1.371-15.8022m-.3497 8.0213.2062 3.7406C1.4297 31.1903 21.7814 42.2653 26.7688 28.5031l1.2375 4.2563C16.7906 48.7749-4.544 27.5717 12.4219 16.175Z"
        fill="magenta"
        transform="translate(100 100)"
    />
  </svg>
</template>

<script setup>
import { ref } from 'vue'
import SeatSVG from './SeatSVG.vue'

const props = defineProps(['seats'])

function log(event)
{
    const newColor = colors[(colors.indexOf(seat.color) + 1 ) % colors.length]

    const tween = event.target.to({
        fill: newColor,
        duration: 0.3
    })
    
    seat.color = newColor
}
</script>