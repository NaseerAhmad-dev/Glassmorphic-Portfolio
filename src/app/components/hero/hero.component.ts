import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="hero">
      <div class="gradient-bg"></div>
      <div class="hero-content">
        <h1 class="hero-title">
          <span class="gradient-text"> Naseer Ahmad A Software Developer</span>
        </h1>
        <p class="hero-subtitle">
          Building exceptional digital experiences with modern technologies
        </p>
        <div class="hero-buttons">
          <button class="btn-primary">View Projects</button>
          <button class="btn-secondary">Get In Touch</button>
        </div>
      </div>
      <div class="scroll-indicator">
        <div class="mouse">
          <div class="wheel"></div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero {
      position: relative;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      background: rgba(17, 24, 39, 0.95);
    }

    .gradient-bg {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: radial-gradient(circle at 20% 50%, rgba(79, 70, 229, 0.2) 0%, transparent 50%),
                  radial-gradient(circle at 80% 50%, rgba(124, 58, 237, 0.2) 0%, transparent 50%);
      animation: pulse 8s ease-in-out infinite;
    }

    @keyframes pulse {
      0%, 100% {
        opacity: 0.5;
      }
      50% {
        opacity: 0.8;
      }
    }

    .hero-content {
      position: relative;
      z-index: 1;
      text-align: center;
      padding: 2rem;
      max-width: 900px;
    }

    .hero-title {
      font-size: 4rem;
      font-weight: 600;
      margin-bottom: 1.5rem;
      line-height: 1.2;
    }

    .gradient-text {
      background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #818cf8 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      animation: gradientShift 5s ease infinite;
    }

    @keyframes gradientShift {
      0%, 100% {
        background-position: 0% 50%;
      }
      50% {
        background-position: 100% 50%;
      }
    }

    .hero-subtitle {
      font-size: 1.5rem;
      color: #d1d5db;
      margin-bottom: 3rem;
      font-weight: 400;
    }

    .hero-buttons {
      display: flex;
      gap: 1.5rem;
      justify-content: center;
      flex-wrap: wrap;
    }

    .btn-primary, .btn-secondary {
      padding: 1rem 2.5rem;
      font-size: 1.1rem;
      font-weight: 500;
      border-radius: 8px;
      border: none;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .btn-primary {
      background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
      color: #f3f4f6;
      box-shadow: 0 4px 15px rgba(79, 70, 229, 0.3);
    }

    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(79, 70, 229, 0.4);
    }

    .btn-secondary {
      background: rgba(129, 140, 248, 0.1);
      color: #818cf8;
      border: 2px solid #818cf8;
    }

    .btn-secondary:hover {
      background: rgba(129, 140, 248, 0.2);
      transform: translateY(-2px);
    }

    .scroll-indicator {
      position: absolute;
      bottom: 2rem;
      left: 50%;
      transform: translateX(-50%);
      z-index: 1;
    }

    .mouse {
      width: 26px;
      height: 40px;
      border: 2px solid #818cf8;
      border-radius: 13px;
      display: flex;
      justify-content: center;
      padding-top: 8px;
    }

    .wheel {
      width: 4px;
      height: 8px;
      background: #818cf8;
      border-radius: 2px;
      animation: scroll 1.5s ease-in-out infinite;
    }

    @keyframes scroll {
      0% {
        transform: translateY(0);
        opacity: 1;
      }
      100% {
        transform: translateY(12px);
        opacity: 0;
      }
    }

    @media (max-width: 768px) {
      .hero-title {
        font-size: 2.5rem;
      }

      .hero-subtitle {
        font-size: 1.2rem;
      }

      .hero-buttons {
        flex-direction: column;
        align-items: center;
      }

      .btn-primary, .btn-secondary {
        width: 100%;
        max-width: 300px;
      }
    }
  `]
})
export class HeroComponent {}
