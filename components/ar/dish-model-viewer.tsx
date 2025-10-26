"use client";

import { useEffect, useRef } from 'react';

interface DishModelViewerProps {
  dishName: string;
  dishDescription: string;
  price: number;
  modelUrl?: string;
  className?: string;
}

export function DishModelViewer({ 
  dishName, 
  dishDescription, 
  price, 
  modelUrl, 
  className 
}: DishModelViewerProps) {
  const viewerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Load model-viewer script
    if (!document.querySelector('script[src*="model-viewer"]')) {
      const script = document.createElement('script');
      script.type = 'module';
      script.src = 'https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js';
      document.head.appendChild(script);
    }
  }, []);

  // Fallback 3D placeholder if no model URL provided
  const defaultModelUrl = 'https://modelviewer.dev/shared-assets/models/Astronaut.glb';

  return (
    <div className={`relative bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl overflow-hidden border border-gray-200 ${className}`}>
      <div className="aspect-square">
        {/* @ts-ignore - model-viewer is loaded dynamically */}
        <model-viewer
          ref={viewerRef}
          src={modelUrl || defaultModelUrl}
          alt={`3D model of ${dishName}`}
          camera-controls
          auto-rotate
          auto-rotate-delay="1000"
          rotation-per-second="30deg"
          environment-image="https://modelviewer.dev/shared-assets/environments/moon_1k.hdr"
          shadow-intensity="1"
          camera-orbit="0deg 75deg 105%"
          min-camera-orbit="auto auto auto"
          max-camera-orbit="auto auto auto"
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: 'transparent'
          }}
        />
      </div>
      
      {/* AR/VR Controls Overlay */}
      <div className="absolute top-4 right-4 flex gap-2">
        <button className="p-2 bg-white/90 backdrop-blur-sm rounded-lg shadow-md hover:bg-white transition-colors">
          <svg className="w-5 h-5 text-teal-600" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
          </svg>
        </button>
        <button className="p-2 bg-white/90 backdrop-blur-sm rounded-lg shadow-md hover:bg-white transition-colors">
          <svg className="w-5 h-5 text-orange-500" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
        </button>
      </div>
      
      {/* Dish Info Overlay */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
        <h3 className="text-white font-semibold text-lg mb-1">{dishName}</h3>
        <p className="text-white/80 text-sm mb-2 line-clamp-2">{dishDescription}</p>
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