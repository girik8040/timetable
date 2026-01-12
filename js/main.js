import { buildDaySeg, setSelectedDay, startTick } from "./app.js";
import { weekdayKey } from "./utils.js";
import { animateIntro } from "./animations.js";

(function init(){
  buildDaySeg();

  const today = weekdayKey(new Date());
  setSelectedDay(today, false);

  animateIntro();
  startTick();
})();
