import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="experience" id="experience">
      <div class="container">
        <h2 class="section-title">Work Experience</h2>
        <div class="timeline">
          <div class="timeline-item" *ngFor="let exp of experience; let i = index" [class.left]="i % 2 === 0" [class.right]="i % 2 !== 0">
            <div class="timeline-content">
              <div class="experience-card">
                <div class="card-header">
                  <div class="company-icon">💼</div>
                  <div class="status-badge" [class.current]="exp.current" [class.completed]="!exp.current">
                    <span class="badge-text" *ngIf="exp.current">Current</span>
                    <svg class="checkmark" *ngIf="!exp.current" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                </div>
                <h3 class="position">{{ exp.position }}</h3>
                <h4 class="company">{{ exp.company }}</h4>
                <p class="duration">{{ exp.duration }}</p>
                <p class="description">{{ exp.description }}</p>
                <div class="responsibilities" *ngIf="exp.responsibilities && exp.responsibilities.length > 0">
                  <h5>Key Responsibilities:</h5>
                  <ul>
                    <li *ngFor="let resp of exp.responsibilities">{{ resp }}</li>
                  </ul>
                </div>
                <div class="tech-stack" *ngIf="exp.technologies && exp.technologies.length > 0">
                  <span class="tech-badge" *ngFor="let tech of exp.technologies">{{ tech }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .experience {
      min-height: 100vh;
      background: rgba(17, 24, 39, 0.95);
      padding: 6rem 2rem;
      position: relative;
    }

    .experience::before {
      content: '';
      position: absolute;
      top: 0;
      right: 0;
      width: 100%;
      height: 100%;
      background: radial-gradient(circle at 80% 60%, rgba(124, 58, 237, 0.15) 0%, transparent 50%);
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

    .timeline {
      position: relative;
      padding: 2rem 0;
    }

    .timeline::before {
      content: '';
      position: absolute;
      left: 50%;
      top: 0;
      bottom: 0;
      width: 2px;
      background: linear-gradient(180deg, rgba(79, 70, 229, 0.3) 0%, rgba(124, 58, 237, 0.3) 100%);
      transform: translateX(-50%);
    }

    .timeline-item {
      position: relative;
      margin-bottom: 4rem;
      width: 50%;
      animation: fadeInUp 0.6s ease forwards;
      opacity: 0;
    }

    .timeline-item:nth-child(1) { animation-delay: 0.1s; }
    .timeline-item:nth-child(2) { animation-delay: 0.2s; }
    .timeline-item:nth-child(3) { animation-delay: 0.3s; }
    .timeline-item:nth-child(4) { animation-delay: 0.4s; }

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

    .timeline-item.left {
      left: 0;
      padding-right: 3rem;
    }

    .timeline-item.right {
      left: 50%;
      padding-left: 3rem;
    }

    .timeline-item::before {
      content: '';
      position: absolute;
      top: 1.5rem;
      width: 20px;
      height: 20px;
      background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
      border-radius: 50%;
      border: 3px solid rgba(17, 24, 39, 0.95);
      box-shadow: 0 0 20px rgba(79, 70, 229, 0.6);
      z-index: 2;
    }

    .timeline-item.left::before {
      right: -10px;
    }

    .timeline-item.right::before {
      left: -10px;
    }

    .timeline-content {
      position: relative;
    }

    .experience-card {
      background: rgba(55, 65, 81, 0.3);
      border-radius: 12px;
      padding: 2.5rem;
      backdrop-filter: blur(10px);
      border: 1px solid rgba(129, 140, 248, 0.2);
      transition: all 0.4s ease;
    }

    .experience-card:hover {
      transform: translateY(-5px);
      border-color: rgba(124, 58, 237, 0.5);
      box-shadow: 0 12px 40px rgba(79, 70, 229, 0.4);
      background: rgba(79, 70, 229, 0.1);
    }

    .card-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      margin-bottom: 1.5rem;
    }

    .company-icon {
      font-size: 3rem;
    }

    .status-badge {
      padding: 0.5rem 1rem;
      border-radius: 20px;
      font-size: 0.85rem;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      transition: all 0.3s ease;
    }

    .status-badge.current {
      background: rgba(34, 197, 94, 0.2);
      color: #4ade80;
      border: 1px solid rgba(34, 197, 94, 0.4);
    }

    .status-badge.completed {
      background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
      color: #f3f4f6;
      border: 1px solid rgba(124, 58, 237, 0.5);
      width: 32px;
      height: 32px;
      padding: 0;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .checkmark {
      width: 18px;
      height: 18px;
      color: #f3f4f6;
    }

    .position {
      font-size: 1.5rem;
      color: #f3f4f6;
      margin-bottom: 0.5rem;
      font-weight: 600;
    }

    .company {
      font-size: 1.2rem;
      color: #818cf8;
      margin-bottom: 0.5rem;
      font-weight: 500;
    }

    .duration {
      font-size: 0.95rem;
      color: #9ca3af;
      margin-bottom: 1.2rem;
      font-weight: 500;
    }

    .description {
      font-size: 1rem;
      color: #d1d5db;
      line-height: 1.7;
      margin-bottom: 1.5rem;
    }

    .responsibilities h5 {
      font-size: 1rem;
      color: #a5b4fc;
      margin-bottom: 0.8rem;
      font-weight: 600;
    }

    .responsibilities ul {
      list-style: none;
      padding: 0;
      margin: 0 0 1.5rem 0;
    }

    .responsibilities li {
      font-size: 0.95rem;
      color: #9ca3af;
      line-height: 1.6;
      padding-left: 1.5rem;
      position: relative;
      margin-bottom: 0.5rem;
    }

    .responsibilities li::before {
      content: '▸';
      position: absolute;
      left: 0;
      color: #818cf8;
      font-weight: bold;
    }

    .tech-stack {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .tech-badge {
      padding: 0.4rem 1rem;
      background: rgba(79, 70, 229, 0.2);
      color: #a5b4fc;
      border-radius: 6px;
      font-size: 0.85rem;
      font-weight: 500;
      border: 1px solid rgba(129, 140, 248, 0.3);
    }

    @media (max-width: 968px) {
      .experience {
        padding: 4rem 1.5rem;
      }

      .section-title {
        font-size: 2.5rem;
      }

      .timeline::before {
        left: 20px;
      }

      .timeline-item {
        width: 100%;
        left: 0 !important;
        padding-left: 4rem !important;
        padding-right: 0 !important;
      }

      .timeline-item::before {
        left: 10px !important;
        right: auto !important;
      }

      .experience-card {
        padding: 2rem;
      }
    }
  `]
})
export class ExperienceComponent {
  experience = [
    {
      position: 'UI Developer',
      company: 'Purple Mavens Pvt Ltd.',
      duration: 'Jan 2023 - Present',
      current: true,
      description: 'Leading development of cloud-based enterprise applications, architecting scalable solutions, and mentoring junior developers.',
      responsibilities: [
        'Architected and implemented microservices architecture serving 1M+ users',
        'Led team of 5 developers in agile development environment',
        'Reduced application load time by 60% through performance optimization',
        'Implemented CI/CD pipelines reducing deployment time by 80%'
      ],
      technologies: ['Angular', 'Fast Api', 'AWS', 'Docker', 'PostgreSQL', 'TypeScript']
    },
    {
      position: 'Full Stack Intern',
      company: 'Le Lafe IT Solutions Pvt Ltd.',
      duration: 'Sept 2022 -  Nov 2021',
      current: false,
      description: 'Developed and maintained web applications for various clients in e-commerce and fintech sectors.',
      responsibilities: [
        'Built responsive web applications using modern frameworks',
        'Integrated third-party APIs and payment gateways',
        'Collaborated with UX designers to implement pixel-perfect designs',
        'Conducted code reviews and maintained code quality standards'
      ],
      technologies: ['Angular', 'Python', 'Django', 'MongoDB', 'Redis']
    },
    {
      position: 'Full Stack Developer Intern',
      company: 'Digital London Solutions',
      duration: 'July 2022 - Sept 2022',
      current: false,
      description: 'Created engaging user interfaces and interactive web experiences for diverse clientele.',
      responsibilities: [
        'Developed 20+ responsive websites and web applications',
        'Optimized web performance achieving 95+ Lighthouse scores',
        'Implemented complex animations and interactive features',
        'Worked closely with designers to translate mockups to code'
      ],
      technologies: ['Vue.js', 'JavaScript', 'Sass', 'Webpack', 'Git']
    },
   
  ];
}
