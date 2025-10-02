import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="skills">
      <div class="container">
        <h2 class="section-title">Skills & Expertise</h2>
        <div class="skills-grid">
          <div class="skill-card" *ngFor="let skill of skills">
            <div class="skill-icon">{{ skill.icon }}</div>
            <h3 class="skill-name">{{ skill.name }}</h3>
            <p class="skill-description">{{ skill.description }}</p>
            <div class="skill-level">
              <div class="level-bar">
                <div class="level-fill" [style.width.%]="skill.level"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .skills {
      min-height: 100vh;
      background: rgba(17, 24, 39, 0.95);
      padding: 6rem 2rem;
      position: relative;
    }

    .skills::before {
      content: '';
      position: absolute;
      top: 0;
      right: 0;
      width: 100%;
      height: 100%;
      background: radial-gradient(circle at 30% 70%, rgba(79, 70, 229, 0.15) 0%, transparent 50%);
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

    .skills-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 2rem;
    }

    .skill-card {
      background: rgba(55, 65, 81, 0.3);
      border-radius: 12px;
      padding: 2.5rem;
      backdrop-filter: blur(10px);
      border: 1px solid rgba(129, 140, 248, 0.2);
      transition: all 0.4s ease;
      animation: fadeInUp 0.6s ease forwards;
      opacity: 0;
    }

    .skill-card:nth-child(1) { animation-delay: 0.1s; }
    .skill-card:nth-child(2) { animation-delay: 0.2s; }
    .skill-card:nth-child(3) { animation-delay: 0.3s; }
    .skill-card:nth-child(4) { animation-delay: 0.4s; }
    .skill-card:nth-child(5) { animation-delay: 0.5s; }
    .skill-card:nth-child(6) { animation-delay: 0.6s; }

    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .skill-card:hover {
      transform: translateY(-8px);
      border-color: rgba(124, 58, 237, 0.5);
      box-shadow: 0 12px 40px rgba(79, 70, 229, 0.4);
      background: rgba(79, 70, 229, 0.1);
    }

    .skill-icon {
      font-size: 3rem;
      margin-bottom: 1.5rem;
    }

    .skill-name {
      font-size: 1.5rem;
      color: #f3f4f6;
      margin-bottom: 1rem;
      font-weight: 600;
    }

    .skill-description {
      font-size: 0.95rem;
      color: #9ca3af;
      line-height: 1.6;
      margin-bottom: 1.5rem;
    }

    .skill-level {
      margin-top: auto;
    }

    .level-bar {
      width: 100%;
      height: 8px;
      background: rgba(55, 65, 81, 0.5);
      border-radius: 4px;
      overflow: hidden;
    }

    .level-fill {
      height: 100%;
      background: linear-gradient(90deg, #4f46e5 0%, #7c3aed 100%);
      border-radius: 4px;
      transition: width 1s ease;
      box-shadow: 0 0 10px rgba(79, 70, 229, 0.5);
    }

    @media (max-width: 768px) {
      .skills {
        padding: 4rem 1.5rem;
      }

      .section-title {
        font-size: 2.5rem;
      }

      .skills-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class SkillsComponent {
  skills = [
    {
      icon: '⚡',
      name: 'Frontend Development',
      description: 'Expert in React, Angular, Vue.js and modern CSS frameworks',
      level: 95
    },
    {
      icon: '🚀',
      name: 'Backend Development',
      description: 'Proficient in Node.js, Python, and RESTful API design',
      level: 90
    },
    {
      icon: '💾',
      name: 'Database Management',
      description: 'Experience with PostgreSQL, MongoDB, and Redis',
      level: 85
    },
    {
      icon: '☁️',
      name: 'Cloud & DevOps',
      description: 'AWS, Docker, Kubernetes, and CI/CD pipelines',
      level: 80
    },
    {
      icon: '📱',
      name: 'Mobile Development',
      description: 'React Native and Progressive Web Apps',
      level: 85
    },
    {
      icon: '🎨',
      name: 'UI/UX Design',
      description: 'Creating intuitive and beautiful user interfaces',
      level: 88
    }
  ];
}
