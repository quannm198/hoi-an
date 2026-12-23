export async function limitGpuDraws(page) {
 await page.addInitScript(() => {
  // Keep startup rendering, then bound GPU work while tests advance the clock.
  let remaining = 3000
  const prototype = WebGL2RenderingContext.prototype
  for (const method of ['drawArrays', 'drawElements', 'drawArraysInstanced', 'drawElementsInstanced']) {
   const draw = prototype[method]
   prototype[method] = function (...args) {
    if (remaining > 0) {
     remaining--
     return draw.apply(this, args)
    }
   }
  }
 })
}
