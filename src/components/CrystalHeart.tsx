import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const vertexShader = `
  #define M_PI 3.1415926535897932384626433832795
  uniform float uTime;
  uniform float uSize;
  uniform vec2 uMouse;
  attribute float aScale;
  attribute vec3 aColor;
  attribute float random;
  attribute float random1;
  attribute float aSpeed;
  varying vec3 vColor;
  varying vec2 vUv;

  void main() {
    float signVal = 2.0 * (step(random, 0.5) - 0.5);
    float t = signVal * mod(-uTime * aSpeed * 0.005 + 10.0 * aSpeed * aSpeed, M_PI);
    float a = pow(t, 2.0) * pow((t - signVal * M_PI), 2.0);
    float radius = 0.14;
    
    vec3 myOffset = vec3(
      radius * 16.0 * pow(sin(t), 2.0) * sin(t),
      radius * (13.0 * cos(t) - 5.0 * cos(2.0 * t) - 2.0 * cos(3.0 * t) - cos(4.0 * t)),
      0.15 * (a * (random1 - 0.5)) * sin(abs(10.0 * (sin(0.2 * uTime + 0.2 * random))) * t)
    );

    // Mouse reactivity: subtle push away from mouse
    vec2 mouseEffect = uMouse * 0.5;
    myOffset.xy += mouseEffect * (1.0 - distance(myOffset.xy, mouseEffect));

    vec3 displacedPosition = myOffset;
    vec4 modelPosition = modelMatrix * vec4(displacedPosition.xyz, 1.0);

    vec4 viewPosition = viewMatrix * modelPosition;
    viewPosition.xyz += position * aScale * uSize * pow(a, 0.5) * 0.5;
    gl_Position = projectionMatrix * viewPosition;

    vColor = aColor;
    vUv = uv;
  }
`;

const fragmentShader = `
  varying vec3 vColor;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;
    vec3 color = vColor;
    float strength = distance(uv, vec2(0.5));
    strength *= 2.0;
    strength = 1.0 - strength;
    gl_FragColor = vec4(strength * color, 1.0);
  }
`;

const vertexShaderSnow = `
  #define M_PI 3.1415926535897932384626433832795
  uniform float uTime;
  uniform float uSize;
  uniform vec2 uMouse;
  attribute float aScale;
  attribute vec3 aColor;
  attribute float phi;
  attribute float random;
  attribute float random1;
  varying vec3 vColor;
  varying vec2 vUv;

  void main() {
    float t = mod((-uTime + 100.0) * 0.06 * random1 + random * 2.0 * M_PI, 2.0 * M_PI);
    vec3 myOffset = vec3(5.85 * cos(phi * t), 2.0 * (t - M_PI), 3.0 * sin(phi * t / t));
    
    // Mouse reactivity for snow
    myOffset.xy += uMouse * 0.2;

    vec4 modelPosition = modelMatrix * vec4(myOffset, 1.0);
    vec4 viewPosition = viewMatrix * modelPosition;
    viewPosition.xyz += position * aScale * uSize;
    gl_Position = projectionMatrix * viewPosition;

    vColor = aColor;
    vUv = uv;
  }
`;

const fragmentShaderSnow = `
  uniform sampler2D uTex;
  varying vec3 vColor;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;
    vec3 color = vColor;
    float strength = distance(uv, vec2(0.5, 0.65));
    strength *= 2.0;
    strength = 1.0 - strength;
    vec3 textureColor = texture2D(uTex, uv).rgb;
    gl_FragColor = vec4(textureColor * color * (strength + 0.3), 1.0);
  }
`;

export const CrystalHeart: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const scene = new THREE.Scene();
    
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 100);
    camera.position.set(0, 0, 4.5);
    scene.add(camera);

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height, false);
    renderer.setClearColor(0x000000, 0);

    const clock = new THREE.Clock();
    const textureLoader = new THREE.TextureLoader();
    const gltfLoader = new GLTFLoader();

    // Heart Material
    const heartMaterial = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uSize: { value: 0.2 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uTex: { value: textureLoader.load('https://assets.codepen.io/74321/heart.png') }
      },
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      transparent: true
    });

    const count = 1500;
    const instancedGeometry = new THREE.InstancedBufferGeometry();
    const squareGeometry = new THREE.PlaneGeometry(1, 1);
    
    Object.keys(squareGeometry.attributes).forEach(attr => {
      instancedGeometry.attributes[attr] = squareGeometry.attributes[attr];
    });
    instancedGeometry.index = squareGeometry.index;

    const scales = new Float32Array(count);
    const colors = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    const randoms = new Float32Array(count);
    const randoms1 = new Float32Array(count);
    const colorChoices = ["white", "#ff89aC", "#ffb3c1", "#ff4d6d", "#c9184a", "#ff758f"];

    for (let i = 0; i < count; i++) {
      randoms[i] = Math.random();
      randoms1[i] = Math.random();
      scales[i] = Math.random() * 0.35;
      const colorIndex = Math.floor(Math.random() * colorChoices.length);
      const color = new THREE.Color(colorChoices[colorIndex]);
      colors[i * 3 + 0] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
      speeds[i] = Math.random() * 12.5 * Math.PI;
    }

    instancedGeometry.setAttribute('random', new THREE.InstancedBufferAttribute(randoms, 1));
    instancedGeometry.setAttribute('random1', new THREE.InstancedBufferAttribute(randoms1, 1));
    instancedGeometry.setAttribute('aScale', new THREE.InstancedBufferAttribute(scales, 1));
    instancedGeometry.setAttribute('aSpeed', new THREE.InstancedBufferAttribute(speeds, 1));
    instancedGeometry.setAttribute('aColor', new THREE.InstancedBufferAttribute(colors, 3));

    const heartMesh = new THREE.Mesh(instancedGeometry, heartMaterial);
    scene.add(heartMesh);

    // Snow Material
    const snowMaterial = new THREE.ShaderMaterial({
      vertexShader: vertexShaderSnow,
      fragmentShader: fragmentShaderSnow,
      uniforms: {
        uTime: { value: 0 },
        uSize: { value: 0.3 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uTex: { value: textureLoader.load('https://assets.codepen.io/74321/heart.png') }
      },
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      transparent: true
    });

    const snowCount = 400;
    const snowInstancedGeometry = new THREE.InstancedBufferGeometry();
    Object.keys(squareGeometry.attributes).forEach(attr => {
      snowInstancedGeometry.attributes[attr] = squareGeometry.attributes[attr];
    });
    snowInstancedGeometry.index = squareGeometry.index;

    const snowScales = new Float32Array(snowCount);
    const snowColors = new Float32Array(snowCount * 3);
    const phis = new Float32Array(snowCount);
    const snowRandoms = new Float32Array(snowCount);
    const snowRandoms1 = new Float32Array(snowCount);

    for (let i = 0; i < snowCount; i++) {
      phis[i] = (Math.random() - 0.5) * 10;
      snowRandoms[i] = Math.random();
      snowRandoms1[i] = Math.random();
      snowScales[i] = Math.random() * 0.35;
      const colorIndex = Math.floor(Math.random() * colorChoices.length);
      const color = new THREE.Color(colorChoices[colorIndex]);
      snowColors[i * 3 + 0] = color.r;
      snowColors[i * 3 + 1] = color.g;
      snowColors[i * 3 + 2] = color.b;
    }

    snowInstancedGeometry.setAttribute('phi', new THREE.InstancedBufferAttribute(phis, 1));
    snowInstancedGeometry.setAttribute('random', new THREE.InstancedBufferAttribute(snowRandoms, 1));
    snowInstancedGeometry.setAttribute('random1', new THREE.InstancedBufferAttribute(snowRandoms1, 1));
    snowInstancedGeometry.setAttribute('aScale', new THREE.InstancedBufferAttribute(snowScales, 1));
    snowInstancedGeometry.setAttribute('aColor', new THREE.InstancedBufferAttribute(snowColors, 3));

    const snowMesh = new THREE.Mesh(snowInstancedGeometry, snowMaterial);
    scene.add(snowMesh);

    // Floating Crystals
    const crystalGroup = new THREE.Group();
    const crystalGeo = new THREE.IcosahedronGeometry(0.1, 0);
    const crystalMat = new THREE.MeshMatcapMaterial({
      matcap: textureLoader.load('https://assets.codepen.io/74321/3.png'),
      color: "#ffb3c1",
      transparent: true,
      opacity: 0.6
    });

    for (let i = 0; i < 8; i++) {
      const crystal = new THREE.Mesh(crystalGeo, crystalMat);
      const angle = (i / 8) * Math.PI * 2;
      crystal.position.set(Math.cos(angle) * 1.5, Math.sin(angle) * 1.5, (Math.random() - 0.5) * 2);
      crystal.userData = { 
        angle, 
        speed: 0.2 + Math.random() * 0.5,
        radius: 1.2 + Math.random() * 0.6,
        yOffset: (Math.random() - 0.5) * 2
      };
      crystalGroup.add(crystal);
    }
    scene.add(crystalGroup);

    // Central Heart Model
    let model: THREE.Group | THREE.Mesh | null = null;
    gltfLoader.load('https://assets.codepen.io/74321/heart.glb', (gltf) => {
      model = gltf.scene.children[0] as THREE.Mesh;
      model.scale.set(0.01, 0.01, 0.01);
      model.material = new THREE.MeshMatcapMaterial({
        matcap: textureLoader.load('https://assets.codepen.io/74321/3.png', () => {
          if (model) {
            gsap.to(model.scale, {
              x: 0.35,
              y: 0.35,
              z: 0.35,
              duration: 1.5,
              ease: "elastic.out"
            });
          }
        }),
        color: "#ff89aC"
      });
      scene.add(model);
    });

    const handleResize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    const mouse = new THREE.Vector2();
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      heartMaterial.uniforms.uMouse.value.set(mouse.x, mouse.y);
      snowMaterial.uniforms.uMouse.value.set(mouse.x, mouse.y);

      gsap.to(camera.position, {
        x: mouse.x * 0.3,
        y: mouse.y * 0.3,
        duration: 1.2,
        ease: "power2.out"
      });
    };

    const handleCanvasClick = () => {
      if (model) {
        gsap.to(model.scale, {
          x: 0.5,
          y: 0.5,
          z: 0.5,
          duration: 0.2,
          yoyo: true,
          repeat: 1,
          ease: "power2.out"
        });
        
        // Burst effect for heart size
        gsap.to(heartMaterial.uniforms.uSize, {
          value: 0.4,
          duration: 0.3,
          yoyo: true,
          repeat: 1
        });
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('click', handleCanvasClick);

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();
      
      heartMaterial.uniforms.uTime.value = elapsedTime;
      snowMaterial.uniforms.uTime.value = elapsedTime;

      if (model) {
        model.rotation.y -= 0.01;
        model.position.y = Math.sin(elapsedTime) * 0.1;
      }

      crystalGroup.children.forEach((child) => {
        const crystal = child as THREE.Mesh;
        const { angle, speed, radius, yOffset } = crystal.userData;
        const currentAngle = angle + elapsedTime * speed;
        crystal.position.x = Math.cos(currentAngle) * radius;
        crystal.position.z = Math.sin(currentAngle) * radius;
        crystal.position.y = yOffset + Math.sin(elapsedTime + angle) * 0.2;
        crystal.rotation.x += 0.02;
        crystal.rotation.y += 0.02;
      });

      camera.lookAt(scene.position);
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('click', handleCanvasClick);
      renderer.dispose();
      heartMaterial.dispose();
      snowMaterial.dispose();
      squareGeometry.dispose();
      instancedGeometry.dispose();
      snowInstancedGeometry.dispose();
      crystalGeo.dispose();
      crystalMat.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="webgl w-full h-full cursor-pointer" />;
};
