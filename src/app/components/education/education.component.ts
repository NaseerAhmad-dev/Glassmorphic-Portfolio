import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="education" id="education">
      <div class="container">
        <h2 class="section-title">Education</h2>
        <div class="timeline">
          <div class="timeline-item" *ngFor="let edu of education; let i = index" [class.left]="i % 2 === 0" [class.right]="i % 2 !== 0">
            <div class="timeline-content">
              <div class="education-card">
                <div class="card-header">
                  <div class="degree-icon">🎓</div>
                  <div class="completion-badge completed">
                    <svg class="checkmark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                </div>
                <h3 class="degree">{{ edu.degree }}</h3>
                <h4 class="institution">{{ edu.institution }}</h4>
                <p class="duration">{{ edu.duration }}</p>
                <p class="description">{{ edu.description }}</p>
                <div class="achievements" *ngIf="edu.achievements && edu.achievements.length > 0">
                  <h5>Key Achievements:</h5>
                  <ul>
                    <li *ngFor="let achievement of edu.achievements">{{ achievement }}</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .education {
      min-height: 100vh;
      background: rgba(31, 41, 55, 0.95);
      padding: 6rem 2rem;
      position: relative;
    }

    .education::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: radial-gradient(circle at 20% 40%, rgba(79, 70, 229, 0.15) 0%, transparent 50%);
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
      border: 3px solid rgba(31, 41, 55, 0.95);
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

    .education-card {
      background: rgba(55, 65, 81, 0.3);
      border-radius: 12px;
      padding: 2.5rem;
      backdrop-filter: blur(10px);
      border: 1px solid rgba(129, 140, 248, 0.2);
      transition: all 0.4s ease;
    }

    .education-card:hover {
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

    .degree-icon {
      font-size: 3rem;
    }

    .completion-badge {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: rgba(55, 65, 81, 0.5);
      border: 2px solid rgba(129, 140, 248, 0.3);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s ease;
    }

    .completion-badge.completed {
      background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
      border-color: rgba(124, 58, 237, 0.5);
      animation: checkPulse 0.6s ease;
    }

    @keyframes checkPulse {
      0%, 100% {
        transform: scale(1);
      }
      50% {
        transform: scale(1.1);
      }
    }

    .checkmark {
      width: 18px;
      height: 18px;
      color: #f3f4f6;
    }

    .degree {
      font-size: 1.5rem;
      color: #f3f4f6;
      margin-bottom: 0.8rem;
      font-weight: 600;
    }

    .institution {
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

    .achievements h5 {
      font-size: 1rem;
      color: #a5b4fc;
      margin-bottom: 0.8rem;
      font-weight: 600;
    }

    .achievements ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .achievements li {
      font-size: 0.95rem;
      color: #9ca3af;
      line-height: 1.6;
      padding-left: 1.5rem;
      position: relative;
      margin-bottom: 0.5rem;
    }

    .achievements li::before {
      content: '✓';
      position: absolute;
      left: 0;
      color: #818cf8;
      font-weight: bold;
    }

    @media (max-width: 968px) {
      .education {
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

      .education-card {
        padding: 2rem;
      }
    }
  `]
})
export class EducationComponent {
  education = [
    {
      degree: 'Master of Computer Applications',
      institution: 'University of Kashmir',
      duration: 'Aug 2019 -  Dec 2022',
      description: 'Specialized in Machine Learning and Distributed Systems. Conducted research on scalable web architectures.',
      achievements: [
        'GPA: 7.20/10',
        'Published 2 research papers on distributed systems',
        'Teaching Assistant for Advanced Algorithms'
      ]
    },
    {
      degree: 'Bachelor of Computer Applications',
      institution: 'University of Kashmir',
      duration: '2015 - 2019',
      description: 'Comprehensive foundation in computer science, software engineering, and system design.',
      achievements: [
       'GPA: 7.9/10',
        'Dean\'s List all semesters',
        'Led university coding club'
      ]
    }
  ];
}
