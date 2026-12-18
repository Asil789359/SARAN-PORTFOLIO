import gsap from "gsap"
import Pace from "pace-js"

Pace.start()

Pace.bar.update = function (prog) {
  Pace.trigger("update", prog)
  this.progress = prog
  return this.render()
} // override update func to trigger 'update' event

const $percentage = document.querySelector(".percentage")
const $line = document.querySelector(".line")

const $loader = document.querySelector(".loader")

let dismountHasRun = false
let paceDone = false

function tryDismount() {
  if (dismountHasRun || !window.hasMounted || !paceDone) return
  dismountHasRun = true

  gsap.to(".loader", {
    opacity: 0,
    duration: 0.6,
    onComplete: () => gsap.set($loader, { display: "none" }),
  })
}

Pace.on("update", (progress) => {
  $percentage.innerHTML = progress.toFixed(0) + "%"
  $line.style.width = progress.toFixed(0) + "%"
  if (progress >= 100) {
    paceDone = true
  }
  tryDismount()
})

Pace.on("done", () => {
  paceDone = true
  $percentage.innerHTML = "100%"
  $line.style.width = "100%"
  tryDismount()
})

window.addEventListener("app:mounted", tryDismount)

// Pace.on("update", (progress) => {
//   $percentage.innerHTML = progress.toFixed(0) + "%"
//   $line.style.width = progress.toFixed(0) + "%"

//   if (progress.toFixed(0) > 99) {
//     if (!dismountHasRun) {
//       dismountHasRun = true

//       gsap.to(".loader .content", {
//         opacity: 0,
//         duration: 0.3,
//         delay: 0.4,
//         onComplete: () => gsap.set($loader, { display: "none" }),
//       })
//     }
//   }
// })
