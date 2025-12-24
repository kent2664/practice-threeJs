import logo from './logo.svg';
import './App.css';
import { Canvas } from '@react-three/fiber'
import { OrbitControls, MeshDistortMaterial, Sphere } from '@react-three/drei'

function App() {
  return (
    <div style={{ width: "100vw", height: "100vh", background: "#111" }}>
      <Canvas>
         <color attach="background" args={['#202030']} />
         <fog attach="fog" args={['#202030', 10, 25]} />
        <ambientLight intensity={1} />
        <OrbitControls enableZoom={false} />
        <Sphere args={[1, 100, 200]} scale={2}>
          <MeshDistortMaterial color="#8352fd" speed={2} distort={0.6} />
        </Sphere>
      </Canvas>
      <h1 style={{ position: 'absolute', top: '50%', left: '10%', color: 'white' }}>My Portfolio</h1>
    </div>
  );
}

export default App;
