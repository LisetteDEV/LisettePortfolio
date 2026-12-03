import { useEffect, useRef } from 'react'

/**
 * ContourLights — Reflet lumineux fin, fluide et élégant qui glisse en continu
 * le long du contour exact de l'image portrait (hero.png).
 */
function ContourLights({ imageSrc = 'hero.png', isDark = true }) {
  const canvasRef = useRef(null)
  const isDarkRef = useRef(isDark)

  useEffect(() => {
    isDarkRef.current = isDark
  }, [isDark])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const W = 480
    const H = 820
    canvas.width = W
    canvas.height = H

    // Zone exacte de l'image dans le canvas : left -5%, right -5%, top -4%, bottom 0%
    const imgX = W * (0.05 / 1.10)
    const imgW = W * (1.00 / 1.10)
    const imgY = H * (0.04 / 1.04)
    const imgH = H * (1.00 / 1.04)

    let pathPoints = []
    let destroyed = false
    let rafId = null

    const extractOrderedContour = (img) => {
      const sw = 180
      const sh = 314
      const off = document.createElement('canvas')
      off.width = sw
      off.height = sh
      const octx = off.getContext('2d', { willReadFrequently: true })
      octx.drawImage(img, 0, 0, sw, sh)
      const data = octx.getImageData(0, 0, sw, sh).data

      const isSolid = (x, y) => {
        if (x < 0 || y < 0 || x >= sw || y >= sh) return false
        return data[(y * sw + x) * 4 + 3] > 110
      }

      const bottomLimit = Math.floor(sh * 0.93)

      let startX = -1
      let startY = bottomLimit
      for (let y = bottomLimit; y >= Math.floor(sh * 0.65); y--) {
        for (let x = 1; x < sw - 1; x++) {
          if (isSolid(x, y)) {
            startX = x
            startY = y
            break
          }
        }
        if (startX !== -1) break
      }

      if (startX === -1) return []

      const dirs = [
        [0, -1],
        [1, -1],
        [1, 0],
        [1, 1],
        [0, 1],
        [-1, 1],
        [-1, 0],
        [-1, -1],
      ]

      const raw = []
      let cx = startX
      let cy = startY
      let backDir = 6
      const visited = new Set()

      for (let step = 0; step < 3200; step++) {
        raw.push({ x: cx, y: cy })
        visited.add(cy * sw + cx)

        let found = false
        for (let i = 0; i < 8; i++) {
          const d = (backDir + i) % 8
          const nx = cx + dirs[d][0]
          const ny = cy + dirs[d][1]
          if (isSolid(nx, ny)) {
            backDir = (d % 2 === 0 ? d + 6 : d + 5) % 8
            cx = nx
            cy = ny
            found = true
            break
          }
        }

        if (!found) break
        if (step > 30 && cy >= bottomLimit && cx > sw * 0.5) {
          raw.push({ x: cx, y: cy })
          break
        }
        if (step > 30 && cx === startX && cy === startY) break
        if (step > 40 && visited.has(cy * sw + cx) && cy > sh * 0.7 && cx > sw * 0.5) break
      }

      if (raw.length < 40) return []

      const smoothed = raw.map((_, idx) => {
        let sx = 0
        let sy = 0
        let count = 0
        for (let k = -3; k <= 3; k++) {
          const p = raw[Math.min(raw.length - 1, Math.max(0, idx + k))]
          sx += p.x
          sy += p.y
          count++
        }
        return {
          x: imgX + ((sx / count) / sw) * imgW,
          y: imgY + ((sy / count) / sh) * imgH,
        }
      })

      const lengths = [0]
      for (let i = 1; i < smoothed.length; i++) {
        const dx = smoothed[i].x - smoothed[i - 1].x
        const dy = smoothed[i].y - smoothed[i - 1].y
        lengths.push(lengths[i - 1] + Math.hypot(dx, dy))
      }

      const totalLen = lengths[lengths.length - 1]
      const targetCount = 260
      const uniform = []
      let cursor = 0

      for (let i = 0; i < targetCount; i++) {
        const targetD = (i / (targetCount - 1)) * totalLen
        while (cursor < lengths.length - 2 && lengths[cursor + 1] < targetD) {
          cursor++
        }
        const segLen = lengths[cursor + 1] - lengths[cursor] || 1
        const ratio = Math.max(0, Math.min(1, (targetD - lengths[cursor]) / segLen))
        uniform.push({
          x: smoothed[cursor].x + (smoothed[cursor + 1].x - smoothed[cursor].x) * ratio,
          y: smoothed[cursor].y + (smoothed[cursor + 1].y - smoothed[cursor].y) * ratio,
        })
      }

      return uniform
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const startTime = performance.now()

    const render = (now) => {
      if (destroyed) return
      ctx.clearRect(0, 0, W, H)

      if (pathPoints.length > 2) {
        const t = (now - startTime) * 0.001
        const dark = isDarkRef.current
        const N = pathPoints.length

        ctx.save()
        ctx.globalCompositeOperation = dark ? 'lighter' : 'source-over'

        // 1) Contour filaire très discret et transparent
        ctx.beginPath()
        ctx.moveTo(pathPoints[0].x, pathPoints[0].y)
        for (let i = 1; i < N; i++) {
          ctx.lineTo(pathPoints[i].x, pathPoints[i].y)
        }
        ctx.strokeStyle = dark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(192, 0, 26, 0.20)'
        ctx.lineWidth = 1.2
        ctx.lineJoin = 'round'
        ctx.lineCap = 'round'
        ctx.stroke()

        // 2) Deux reflets lumineux lents et soyeux (sans boules néon agressives)
        const pulseCount = 2
        const trailLen = 54

        for (let c = 0; c < pulseCount; c++) {
          const headFloat = ((t * 0.095 + c / pulseCount) % 1) * N

          for (let s = 0; s < trailLen; s++) {
            const idx = Math.floor(headFloat - s + N) % N
            if (idx >= N - 1) continue
            const nextIdx = idx + 1

            const edgeFade = Math.min(1, idx / 18, (N - 1 - idx) / 18)
            // Courbe douce en cloche asymétrique (tête progressive, traînée longue)
            const norm = s / trailLen
            const headSoft = Math.min(1, s / 4)
            const tailFade = Math.pow(1 - norm, 1.9) * (0.35 + 0.65 * headSoft)
            const alpha = tailFade * edgeFade
            if (alpha <= 0.01) continue

            const headMix = Math.max(0, 1 - s / 16)

            // Léger halo translucide (très fin : max 4.5px)
            ctx.beginPath()
            ctx.moveTo(pathPoints[idx].x, pathPoints[idx].y)
            ctx.lineTo(pathPoints[nextIdx].x, pathPoints[nextIdx].y)
            ctx.strokeStyle = dark
              ? `rgba(232, 0, 61, ${0.14 * alpha})`
              : `rgba(192, 0, 26, ${0.22 * alpha})`
            ctx.lineWidth = 4.2 * tailFade + 1.2
            ctx.lineCap = 'round'
            ctx.stroke()

            // Liseré principal fin et raffiné
            ctx.beginPath()
            ctx.moveTo(pathPoints[idx].x, pathPoints[idx].y)
            ctx.lineTo(pathPoints[nextIdx].x, pathPoints[nextIdx].y)
            if (dark) {
              const r = 232 + Math.round(23 * headMix)
              const g = Math.round(235 * headMix)
              const b = 61 + Math.round(188 * headMix)
              ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(0.28 + 0.36 * headMix) * alpha})`
            } else {
              const r = 180 + Math.round(52 * headMix)
              const g = Math.round(18 * headMix)
              const b = 26 + Math.round(30 * headMix)
              ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(0.48 + 0.34 * headMix) * alpha})`
            }
            ctx.lineWidth = 1.8 * tailFade + 0.7
            ctx.lineCap = 'round'
            ctx.stroke()
          }
        }

        ctx.restore()
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(render)
      }
    }

    const img = new Image()
    img.src = imageSrc
    img.onload = () => {
      if (destroyed) return
      pathPoints = extractOrderedContour(img)
      if (prefersReducedMotion) {
        rafId = requestAnimationFrame(render)
      }
    }

    rafId = requestAnimationFrame(render)

    return () => {
      destroyed = true
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [imageSrc])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none select-none absolute z-20"
      style={{
        left: '-5%',
        right: '-5%',
        top: '-4%',
        bottom: '0%',
        width: '110%',
        height: '104%',
      }}
    />
  )
}

export default ContourLights
