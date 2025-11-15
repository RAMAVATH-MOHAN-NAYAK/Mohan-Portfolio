import React, {useRef, useEffect} from 'react'
import * as THREE from 'three'

export default function Hero3D(){
  const mount = useRef(null)
  useEffect(()=>{
    const width = 420
    const height = 300
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, width/height, 0.1, 1000)
    camera.position.set(0,0,6)

    const renderer = new THREE.WebGLRenderer({alpha:true, antialias:true})
    renderer.setSize(width, height)
    renderer.setPixelRatio(window.devicePixelRatio || 1)
    mount.current.appendChild(renderer.domElement)

    // lights
    const ambient = new THREE.AmbientLight(0xffffff, 0.6)
    scene.add(ambient)
    const dir = new THREE.DirectionalLight(0xffffff, 0.6)
    dir.position.set(5,5,5)
    scene.add(dir)

    // geometry - rounded box-ish via extruded lathe style (simple)
    const geometry = new THREE.TorusKnotGeometry(0.9, 0.35, 120, 16)
    const material = new THREE.MeshStandardMaterial({metalness:0.6, roughness:0.15, envMapIntensity:1})
    const knot = new THREE.Mesh(geometry, material)
    scene.add(knot)

    // subtle particles
    const partGeom = new THREE.BufferGeometry()
    const count = 200
    const positions = new Float32Array(count * 3)
    for(let i=0;i<count;i++){
      positions[i*3+0] = (Math.random()-0.5) * 8
      positions[i*3+1] = (Math.random()-0.5) * 6
      positions[i*3+2] = (Math.random()-0.5) * 6
    }
    partGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const particles = new THREE.Points(partGeom, new THREE.PointsMaterial({size:0.03}))
    scene.add(particles)

    let frame = 0
    function animate(){
      frame += 0.01
      knot.rotation.x += 0.005
      knot.rotation.y += 0.01
      particles.rotation.y += 0.001
      renderer.render(scene, camera)
      requestAnimationFrame(animate)
    }
    animate()

    // handle resize if container changes
    function cleanup(){
      mount.current.removeChild(renderer.domElement)
      renderer.dispose()
    }
    return cleanup
  },[])
  return <div ref={mount} style={{width:420,height:300}} />
}
