import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="about">
      <div class="container">
        <h2 class="section-title">About Me</h2>
        <div class="about-content">
          <div class="about-card">
            <div class="card-inner">
              <h3>Who I Am</h3>
              <p>
                A passionate software developer with expertise in building scalable web applications
                and crafting exceptional user experiences. I love turning complex problems into
                simple, beautiful, and intuitive solutions.
              </p>
              <p>
                With a strong foundation in modern web technologies and a keen eye for design,
                I create applications that not only work flawlessly but also delight users.
              </p>
            </div>
          </div>
          <div class="about-stats">
            <div class="stat-card">
              <div class="stat-number">5+</div>
              <div class="stat-label">Years Experience</div>
            </div>
            <div class="stat-card">
              <div class="stat-number">50+</div>
              <div class="stat-label">Projects Completed</div>
            </div>
            <div class="stat-card">
              <div class="stat-number">30+</div>
              <div class="stat-label">Happy Clients</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .about {
      min-height: 100vh;
      background: rgba(31, 41, 55, 0.95);
      padding: 6rem 2rem;
      position: relative;
    }

    .about::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: radial-gradient(circle at 70% 30%, rgba(124, 58, 237, 0.15) 0%, transparent 50%);
      pointer-events: none;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      position: relative;
      z-index: 1;
    }

    .section-title {
      font-size: 3rem;
      font-weight: 600;
      text-align: center;
      margin-bottom: 4rem;
      background: linear-gradient(135deg, #818cf8 0%, #a5b4fc 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .about-content {
      display: flex;
      flex-direction: column;
      gap: 3rem;
    }

    .about-card {
      background: rgba(55, 65, 81, 0.3);
      border-radius: 12px;
      padding: 3rem;
      backdrop-filter: blur(10px);
      border: 1px solid rgba(129, 140, 248, 0.2);
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
      transition: all 0.3s ease;
    }

    .about-card:hover {
      transform: translateY(-5px);
      border-color: rgba(129, 140, 248, 0.4);
      box-shadow: 0 12px 40px rgba(79, 70, 229, 0.3);
    }

    .card-inner h3 {
      font-size: 1.8rem;
      color: #f3f4f6;
      margin-bottom: 1.5rem;
      font-weight: 600;
    }

    .card-inner p {
      font-size: 1.1rem;
      color: #d1d5db;
      line-height: 1.8;
      margin-bottom: 1.2rem;
    }

    .card-inner p:last-child {
      margin-bottom: 0;
    }

    .about-stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 2rem;
    }

    .stat-card {
      background: rgba(55, 65, 81, 0.3);
      border-radius: 12px;
      padding: 2.5rem 1.5rem;
      text-align: center;
      backdrop-filter: blur(10px);
      border: 1px solid rgba(129, 140, 248, 0.2);
      transition: all 0.3s ease;
    }

    .stat-card:hover {
      transform: translateY(-5px);
      background: rgba(79, 70, 229, 0.1);
      border-color: rgba(124, 58, 237, 0.4);
    }

    .stat-number {
      font-size: 3rem;
      font-weight: 600;
      background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      margin-bottom: 0.5rem;
    }

    .stat-label {
      font-size: 1rem;
      color: #9ca3af;
      font-weight: 500;
    }

    @media (max-width: 768px) {
      .about {
        padding: 4rem 1.5rem;
      }

      .section-title {
        font-size: 2.5rem;
      }

      .about-card {
        padding: 2rem;
      }

      .card-inner h3 {
        font-size: 1.5rem;
      }

      .card-inner p {
        font-size: 1rem;
      }

      .stat-number {
        font-size: 2.5rem;
      }
    }
  `]
})
export class AboutComponent {}
