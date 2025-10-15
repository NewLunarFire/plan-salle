<template>
  <v-stage ref="stage" :config="{
  width: 800,
  height: 300
}">
    <v-layer>
      <v-image :config="{
        x: 0,
        y: 0,
        image: cloudImage,
        scale: {
          x: 0.5,
          y: 0.2
        }
      }" />
    </v-layer>
    <v-layer ref="layer">
        <Seat v-for="seat in props.seats" foo="bar" :seat="seat"/>  
        <v-path :config="{
          x: 100,
          y: 100,
          data: 'M18.665 6.5206c-.0006-1.7599-1.4418-3.1887-3.2216-3.1939-1.7798-.0051-3.2263 1.4154-3.2333 3.1753-.0071 1.7599 1.4279 3.1948 3.2077 3.2075 1.7797.0127 3.2324-1.4016 3.2471-3.1614M16.0187 9.6689l.1443 6.2776h7.2878v2.8863H16.9567v2.2368H27.8523l4.0407 9.9576 2.8141-.7216 1.1545 2.7419-5.4838 1.7318-4.5459-10.8956-11.6893.0722-1.371-15.8022m-.3497 8.0213.2062 3.7406C1.4297 31.1903 21.7814 42.2653 26.7688 28.5031l1.2375 4.2563C16.7906 48.7749-4.544 27.5717 12.4219 16.175Z',
          fill: 'magenta',
          scale: {
            x: 1,
            y: 1
          }
        }" />
    </v-layer>
  </v-stage>
</template>

<script setup>
import { useImage } from 'vue-konva';
import Seat from './Seat.vue'

const props = defineProps(['seats'])
const [cloudImage] = useImage('https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1974')
</script>
