import { createApp, reactive, ref } from 'vue'
import VueKonva from 'vue-konva';
import SeatPlan from './components/SeatPlan.vue'
import SeatPlanSVG from './components/SeatPlanSVG.vue'

const colors = ['#0000CC', 'navy', 'darkred', '#990000', 'darkgreen', 'forestgreen', '#6600CC', '#990099', 'teal', 'darkorange']
const shapes = ['circle', 'square', 'hexagon', 'triangle']

const seats = [...Array(colors.length).keys()].map(i => i + 1).map(i => ({
  index: i,
  x: i * 30,
  y: 50,
  color: colors[0],
  shape: shapes[0]
}))

const props = reactive({ seats })

// This file is only used during development
// It won't be included in the library build
const app = createApp(SeatPlan, props)

app.use(VueKonva)
app.mount('#app')

const appSvg = createApp(SeatPlanSVG, props)

appSvg.mount('#app-svg')