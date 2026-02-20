import { PlannerModel } from "./model.js";
import { PlannerView } from "./view.js";
import { PlannerController } from "./controller.js";

const model = new PlannerModel();
const view = new PlannerView();
const controller = new PlannerController(model, view);

controller.init();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
