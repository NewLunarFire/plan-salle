import VueKonva from 'vue-konva';
import SeatPlan from './components/SeatPlan.vue'
import SeatPlanSVG from './components/SeatPlanSVG.vue'

// Export the component
export { SeatPlan, SeatPlanSVG }

// Export an install function for Vue.use()
export default {
  install(app) {
    app.component("SeatPlan", SeatPlan),
    app.component("SeatPlanSVG", SeatPlanSVG)
  }
}

// Allow direct mounting without Vue app
export function mount(vue, elementOrSelector, props = {}) {
  const app = vue.createApp(SeatPlan, props)
  app.use(VueKonva)
  
  let element
  if (typeof elementOrSelector === 'string') {
    element = document.querySelector(elementOrSelector)
  } else {
    element = elementOrSelector
  }
  
  return app.mount(element)
}