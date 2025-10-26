"use client";

import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Box, Sphere, Cylinder } from '@react-three/drei';
import * as THREE from 'three';

interface Dish3DModelProps {
  dishType: 'pizza' | 'burger' | 'salad' | 'dessert' | 'drink';
  dishName: string;
  price: number;
  className?: string;
}

function PizzaModel() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <group ref={meshRef}>
      {/* Pizza base */}
      <Cylinder args={[2, 2, 0.2, 32]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#D2691E" />
      </Cylinder>
      {/* Cheese layer */}
      <Cylinder args={[1.9, 1.9, 0.1, 32]} position={[0, 0.15, 0]}>
        <meshStandardMaterial color="#FFF8DC" />
      </Cylinder>
      {/* Pepperoni */}
      {Array.from({ length: 8 }).map((_, i) => (
        <Cylinder
          key={i}
          args={[0.2, 0.2, 0.05, 16]}
          position={[
            Math.cos((i * Math.PI * 2) / 8) * 1.2,
            0.25,
            Math.sin((i * Math.PI * 2) / 8) * 1.2
          ]}
        >
          <meshStandardMaterial color="#8B0000" />
        </Cylinder>
      ))}
    </group>
  );
}

function BurgerModel() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  return (
    <group ref={meshRef}>
      {/* Bottom bun */}
      <Sphere args={[1.5, 32, 16]} position={[0, -0.5, 0]} scale={[1, 0.4, 1]}>
        <meshStandardMaterial color="#DEB887" />
      </Sphere>
      {/* Patty */}
      <Cylinder args={[1.2, 1.2, 0.3, 32]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#8B4513" />
      </Cylinder>
      {/* Cheese */}
      <Box args={[2.2, 0.1, 2.2]} position={[0, 0.2, 0]}>
        <meshStandardMaterial color="#FFD700" />
      </Box>
      {/* Lettuce */}
      <Box args={[2, 0.2, 2]} position={[0, 0.4, 0]}>
        <meshStandardMaterial color="#228B22" />
      </Box>
      {/* Top bun */}
      <Sphere args={[1.5, 32, 16]} position={[0, 1, 0]} scale={[1, 0.5, 1]}>
        <meshStandardMaterial color="#DEB887" />
      </Sphere>
    </group>
  );
}

function SaladModel() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <group ref={meshRef}>
      {/* Bowl */}
      <Sphere args={[1.8, 32, 16]} position={[0, -0.5, 0]} scale={[1, 0.6, 1]}>
        <meshStandardMaterial color="#FFFFFF" />
      </Sphere>
      {/* Lettuce leaves */}
      {Array.from({ length: 12 }).map((_, i) => (
        <Box
          key={i}
          args={[0.3, 0.1, 0.8]}
          position={[
            Math.cos((i * Math.PI * 2) / 12) * 1.2,
            Math.random() * 0.5,
            Math.sin((i * Math.PI * 2) / 12) * 1.2
          ]}
          rotation={[Math.random(), Math.random(), Math.random()]}
        >
          <meshStandardMaterial color="#90EE90" />
        </Box>
      ))}
      {/* Tomatoes */}
      {Array.from({ length: 6 }).map((_, i) => (
        <Sphere
          key={i}
          args={[0.15, 16, 16]}
          position={[
            Math.cos((i * Math.PI * 2) / 6) * 0.8,
            0.2,
            Math.sin((i * Math.PI * 2) / 6) * 0.8
          ]}
        >
          <meshStandardMaterial color="#FF6347" />
        </Sphere>
      ))}
    </group>
  );
}

function DessertModel() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.2;
    }
  });

  return (
    <group ref={meshRef}>
      {/* Cake base */}
      <Cylinder args={[1.5, 1.5, 1, 32]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#8B4513" />
      </Cylinder>
      {/* Frosting */}
      <Cylinder args={[1.6, 1.6, 0.2, 32]} position={[0, 0.6, 0]}>
        <meshStandardMaterial color="#FFB6C1" />
      </Cylinder>
      {/* Cherry on top */}
      <Sphere args={[0.2, 16, 16]} position={[0, 1, 0]}>
        <meshStandardMaterial color="#DC143C" />
      </Sphere>
      {/* Candle */}
      <Cylinder args={[0.05, 0.05, 0.5, 8]} position={[0, 1.25, 0]}>
        <meshStandardMaterial color="#FFFF00" />
      </Cylinder>
    </group>
  );
}

function DrinkModel() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.1;
    }
  });

  return (
    <group ref={meshRef}>
      {/* Glass */}
      <Cylinder args={[0.8, 1, 2.5, 32]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#87CEEB" transparent opacity={0.7} />
      </Cylinder>
      {/* Liquid */}
      <Cylinder args={[0.75, 0.95, 2.3, 32]} position={[0, -0.1, 0]}>
        <meshStandardMaterial color="#FFA500" transparent opacity={0.8} />
      </Cylinder>
      {/* Straw */}
      <Cylinder args={[0.05, 0.05, 3, 8]} position={[0.5, 0.5, 0]}>
        <meshStandardMaterial color="#FF69B4" />
      </Cylinder>
      {/* Ice cubes */}
      {Array.from({ length: 3 }).map((_, i) => (
        <Box
          key={i}
          args={[0.3, 0.3, 0.3]}
          position={[
            (Math.random() - 0.5) * 1.2,
            0.5 + i * 0.4,
            (Math.random() - 0.5) * 1.2
          ]}
        >
          <meshStandardMaterial color="#E0FFFF" transparent opacity={0.8} />
        </Box>
      ))}
    </group>
  );
}

export function Dish3DModel({ dishType, dishName, price, className }: Dish3DModelProps) {
  const [isHovered, setIsHovered] = useState(false);

  const renderModel = () => {
    switch (dishType) {
      case 'pizza':
        return <PizzaModel />;
      case 'burger':
        return <BurgerModel />;
      case 'salad':
        return <SaladModel />;
      case 'dessert':
        return <DessertModel />;
      case 'drink':
        return <DrinkModel />;
      default:
        return <BurgerModel />;
    }
  };

  return (
    <div 
      className={`relative bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl overflow-hidden border border-gray-200 ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="aspect-square">
        <Canvas
          camera={{ position: [0, 2, 8], fov: 45 }}
          style={{ width: '100%', height: '100%' }}
        >
          <ambientLight intensity={0.6} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <pointLight position={[-10, -10, -5]} intensity={0.5} />
          
          {renderModel()}
          
          <OrbitControls
            enablePan={false}
            enableZoom={true}
            enableRotate={true}
            minDistance={5}
            maxDistance={15}
            autoRotate={!isHovered}
            autoRotateSpeed={1}
          />
        </Canvas>
      </div>
      
      {/* Info Overlay */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
        <h3 className="text-white font-semibold text-lg mb-1">{dishName}</h3>
        <div className="flex items-center justify-between">
          <span className="text-white font-bold text-xl">${price.toFixed(2)}</span>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 bg-teal-600 hover:bg-teal-700 text-white text-sm rounded-lg font-medium transition-colors">
              View AR
            </button>
            <button className="px-3 py-1.5 bg-orange-500 hover:bg-orange-600 text-white text-sm rounded-lg font-medium transition-colors">
              Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}