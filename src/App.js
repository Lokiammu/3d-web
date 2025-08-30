// src/App.js
import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import Model from "./Model";
import Header from "./components/Header";
import Footer from "./components/Footer";
import "./App.css";

export default function App() {
  return (
    <div className="App">
      <div className="canvas-container">
        <Canvas camera={{ position: [0, 0, 10], fov: 25 }}>
          <Suspense fallback={null}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1} />
            <Model />
            <Environment preset="sunset" />
            <OrbitControls enableZoom={false} enablePan={false} />
          </Suspense>
        </Canvas>
      </div>
      <div className="content">
        <Header />
        <div className="main-content">
          <header className="main-header">
            <h1 className="header-title">SUMMR STICK</h1>
            <p className="hero-subtitle">
              Tallow-Based Sun Protection in a Stick
            </p>
            <p className="subtitle">
              The ultimate sun solution for all your outdoor adventures!
            </p>
          </header>

          <section className="feature-section">
            <h2>Premium Sun Protection</h2>
            <p>
              Crafted with high-quality tallow, Summer Stick is the perfect way
              to protect your skin while you're on the go. Formulated without
              coconut oil, Summer Stick can be used on the face and body.
            </p>
          </section>

          <section className="feature-section">
            <h2>Easy to Use</h2>
            <p>
              My Summer Stick is incredibly easy to use - simply twist up the
              stick and apply directly to your skin. The solid formula means no
              mess and no spills, making it a great option for travel or outdoor
              activities. Plus, the compact size fits easily into your pocket or
              backpack, so you can always have it on hand.
            </p>
          </section>

          <section className="feature-section">
            <h2>Powerful Protection</h2>
            <p>
              With a 20% mineral zinc oxide formula, our tallow-based Summer
              Stick offers non-toxic sun protection. It is water resistant, but
              please reapply every 30-60 minutes or as needed.
            </p>
          </section>

          <section className="feature-section">
            <h2>Skin Nourishment</h2>
            <p>
              Summer Stick offers sun protection and also helps to nourish and
              moisturize your skin. Tallow is known for its skin-softening
              properties, leaving your skin feeling smooth and hydrated even
              after a day in the sun.
            </p>
          </section>

          <section className="feature-section">
            <h2>Reef Safe & Eco-Friendly</h2>
            <p>
              This product is "reef-safe" because it does not contain oxybenzone
              and octinoxate, two common UV-blocking chemicals, that studies
              have shown can cause coral bleaching.
            </p>
          </section>

          <section className="feature-section">
            <h2>Safety & Usage</h2>
            <p>
              Please practice safe sun habits: Wear protective clothing and
              limit sun exposure during peak sun hours. Be sure to reapply after
              30-60 minutes in direct sunlight or after exposure to water.
            </p>
            <p>
              This product will melt at high temperatures, so please keep cool
              and out of direct sunlight.
            </p>
          </section>

          {/* <section>
            <h2>Ingredients</h2>
            <p>
              Grass-fed beef tallow, beeswax, non-nano zinc oxide, organic extra
              virgin olive oil, organic cocoa powder (for color)
            </p>
          </section> */}
        </div>
      </div>
      <Footer />
    </div>
  );
}
