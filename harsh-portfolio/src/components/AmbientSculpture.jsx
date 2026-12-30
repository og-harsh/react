import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery'

function createOrbitLine(radius, segments, color, opacity) {
  const points = []
  for (let i = 0; i < segments; i += 1) {
    const theta = (i / segments) * Math.PI * 2
    points.push(new THREE.Vector3(Math.cos(theta) * radius, Math.sin(theta) * radius, 0))
  }
  const geometry = new THREE.BufferGeometry().setFromPoints(points)
  const material = new THREE.LineBasicMaterial({
    color,
    transparent: true,
    opacity,
    depthWrite: false,
  })
  return { line: new THREE.LineLoop(geometry, material), geometry, material }
}

export default function AmbientSculpture({ className = '' }) {
  const containerRef = useRef(null)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let renderer
    let frameId = 0
    let disposed = false

    const disposables = []

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'low-power',
      })
    } catch {
      return
    }

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100)
    camera.position.set(0, 0, 7.6)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setClearColor(0x000000, 0)
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.display = 'block'
    renderer.domElement.setAttribute('aria-hidden', 'true')
    container.appendChild(renderer.domElement)

    const rootGroup = new THREE.Group()
    scene.add(rootGroup)

    // Architectural faceted icosahedron core
    const icoGeo = new THREE.IcosahedronGeometry(1.75, 1)
    const icoEdges = new THREE.EdgesGeometry(icoGeo)
    const icoMat = new THREE.LineBasicMaterial({
      color: 0xf2f0e9,
      transparent: true,
      opacity: 0.11,
      depthWrite: false,
    })
    const icoLines = new THREE.LineSegments(icoEdges, icoMat)
    rootGroup.add(icoLines)
    disposables.push(icoGeo, icoEdges, icoMat)

    // Inner delicate octahedron
    const octGeo = new THREE.OctahedronGeometry(0.95, 0)
    const octEdges = new THREE.EdgesGeometry(octGeo)
    const octMat = new THREE.LineBasicMaterial({
      color: 0xc5f467,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
    })
    const octLines = new THREE.LineSegments(octEdges, octMat)
    rootGroup.add(octLines)
    disposables.push(octGeo, octEdges, octMat)

    // Precision orbital hairlines
    const orbitA = createOrbitLine(2.65, 128, 0xf2f0e9, 0.12)
    orbitA.line.rotation.x = Math.PI * 0.36
    orbitA.line.rotation.y = Math.PI * 0.14
    rootGroup.add(orbitA.line)
    disposables.push(orbitA.geometry, orbitA.material)

    const orbitB = createOrbitLine(3.2, 144, 0xc5f467, 0.16)
    orbitB.line.rotation.x = -Math.PI * 0.29
    orbitB.line.rotation.y = -Math.PI * 0.2
    rootGroup.add(orbitB.line)
    disposables.push(orbitB.geometry, orbitB.material)

    const orbitC = createOrbitLine(2.15, 96, 0xf2f0e9, 0.07)
    orbitC.line.rotation.x = Math.PI * 0.48
    orbitC.line.rotation.z = Math.PI * 0.18
    rootGroup.add(orbitC.line)
    disposables.push(orbitC.geometry, orbitC.material)

    // Sparse calibrated orbital nodes (bone + electric lime accents)
    const nodePositions = []
    const nodeColors = []
    const bone = new THREE.Color(0xf2f0e9)
    const lime = new THREE.Color(0xc5f467)

    const rawVerts = icoGeo.attributes.position
    for (let i = 0; i < rawVerts.count; i += 3) {
      nodePositions.push(rawVerts.getX(i), rawVerts.getY(i), rawVerts.getZ(i))
      const c = i % 9 === 0 ? lime : bone
      nodeColors.push(c.r, c.g, c.b)
    }

    for (let i = 0; i < 6; i += 1) {
      const a = (i / 6) * Math.PI * 2
      const p = new THREE.Vector3(Math.cos(a) * 2.65, Math.sin(a) * 2.65, 0)
      p.applyEuler(orbitA.line.rotation)
      nodePositions.push(p.x, p.y, p.z)
      const c = i % 2 === 0 ? lime : bone
      nodeColors.push(c.r, c.g, c.b)
    }

    const nodesGeo = new THREE.BufferGeometry()
    nodesGeo.setAttribute('position', new THREE.Float32BufferAttribute(nodePositions, 3))
    nodesGeo.setAttribute('color', new THREE.Float32BufferAttribute(nodeColors, 3))
    const nodesMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      sizeAttenuation: true,
    })
    const nodes = new THREE.Points(nodesGeo, nodesMat)
    rootGroup.add(nodes)
    disposables.push(nodesGeo, nodesMat)

    const resize = () => {
      if (disposed || !container) return
      const width = container.clientWidth || 1
      const height = container.clientHeight || 1
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height, false)
    }

    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(container)

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
    const onPointerMove = (e) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2
    }

    let scrollProgress = 0
    const onScroll = () => {
      const maxScroll = Math.max(window.innerHeight, 1)
      scrollProgress = Math.min(window.scrollY / maxScroll, 1.5)
    }

    const renderSingleFrame = (elapsed) => {
      rootGroup.rotation.y = elapsed * 0.09 + pointer.x * 0.28 + scrollProgress * 0.65
      rootGroup.rotation.x = Math.sin(elapsed * 0.14) * 0.08 + pointer.y * 0.18
      octLines.rotation.y = -elapsed * 0.22
      octLines.rotation.z = elapsed * 0.12
      orbitA.line.rotation.z = elapsed * 0.06
      orbitB.line.rotation.z = -elapsed * 0.045
      orbitC.line.rotation.y = elapsed * 0.05
      renderer.render(scene, camera)
    }

    if (reducedMotion) {
      renderSingleFrame(1.2)
    } else {
      window.addEventListener('pointermove', onPointerMove, { passive: true })
      window.addEventListener('scroll', onScroll, { passive: true })

      let startTime = performance.now()
      let isVisible = !document.hidden

      const onVisibility = () => {
        isVisible = !document.hidden
        if (isVisible && !frameId && !disposed) {
          frameId = window.requestAnimationFrame(tick)
        }
      }
      document.addEventListener('visibilitychange', onVisibility)

      const tick = (now) => {
        if (disposed || !isVisible) {
          frameId = 0
          return
        }
        const elapsed = (now - startTime) * 0.001
        pointer.x += (pointer.tx - pointer.x) * 0.045
        pointer.y += (pointer.ty - pointer.y) * 0.045
        renderSingleFrame(elapsed)
        frameId = window.requestAnimationFrame(tick)
      }

      frameId = window.requestAnimationFrame(tick)

      const cleanupListeners = () => {
        document.removeEventListener('visibilitychange', onVisibility)
        window.removeEventListener('pointermove', onPointerMove)
        window.removeEventListener('scroll', onScroll)
      }

      const onContextLost = (e) => {
        e.preventDefault()
        if (frameId) {
          window.cancelAnimationFrame(frameId)
          frameId = 0
        }
      }
      renderer.domElement.addEventListener('webglcontextlost', onContextLost)

      return () => {
        disposed = true
        if (frameId) window.cancelAnimationFrame(frameId)
        observer.disconnect()
        cleanupListeners()
        renderer.domElement.removeEventListener('webglcontextlost', onContextLost)
        disposables.forEach((d) => d.dispose?.())
        renderer.dispose()
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement)
        }
      }
    }

    return () => {
      disposed = true
      if (frameId) window.cancelAnimationFrame(frameId)
      observer.disconnect()
      disposables.forEach((d) => d.dispose?.())
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [reducedMotion])

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    />
  )
}
