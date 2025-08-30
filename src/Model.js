// src/Model.js
import React, { useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";

export default function Model(props) {
  const group = useRef();
  // IMPORTANT: Replace with the actual path to your .glb file
  const { nodes, materials } = useGLTF("/Summr_Stick-360.glb");

  // Rotate the model based on scroll position on both X and Y axes
  useFrame(() => {
    if (group.current) {
      const scrollProgress =
        window.scrollY / (document.body.scrollHeight - window.innerHeight);

      // Rotate Y-axis (horizontal rotation) - full 360 degrees
      group.current.rotation.y = scrollProgress * Math.PI * 2;

      // Rotate X-axis (vertical rotation) - full 360 degrees including upside down
      group.current.rotation.x = scrollProgress * Math.PI * 2;

      // Move model vertically based on scroll: bottom -> middle -> top
      // Start at bottom (-2), end at top (2)
      group.current.position.y = -2 + scrollProgress * 4;
    }
  });

  return (
    <group
      ref={group}
      {...props}
      dispose={null}
      scale={[2, 2, 2]} // Normal size
      position={[0, -1, 0]} // Start at bottom of scene
    >
      {/*
        This will render all meshes from your GLB file automatically.
        If you want to customize specific parts, you can inspect the
        nodes and materials objects in the browser console.
      */}
      {Object.keys(nodes).map((nodeName) => {
        const node = nodes[nodeName];
        if (node.geometry) {
          return (
            <mesh
              key={nodeName}
              castShadow
              receiveShadow
              geometry={node.geometry}
              material={
                materials[node.material?.name] ||
                materials[Object.keys(materials)[0]]
              }
            />
          );
        }
        return null;
      })}
    </group>
  );
}

// Preload the model to improve performance
useGLTF.preload("/Summr_Stick-360.glb");
