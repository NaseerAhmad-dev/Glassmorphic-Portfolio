import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="projects">
      <div class="container">
        <h2 class="section-title">Featured Projects</h2>
        <div class="projects-grid">
          <div class="project-card" *ngFor="let project of projects">
            <div class="project-image">
              <div class="project-overlay">
                <button class="view-btn">View Project</button>
              </div>
            </div>
            <div class="project-content">
              <h3 class="project-title">{{ project.title }}</h3>
              <p class="project-description">{{ project.description }}</p>
              <div class="project-tags">
                <span class="tag" *ngFor="let tag of project.tags">{{ tag }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .projects {
      min-height: 100vh;
      background: rgba(31, 41, 55, 0.95);
      padding: 6rem 2rem;
      position: relative;
    }

    .projects::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: radial-gradient(circle at 80% 20%, rgba(124, 58, 237, 0.15) 0%, transparent 50%);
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

    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
      gap: 2.5rem;
    }

    .project-card {
      background: rgba(55, 65, 81, 0.3);
      border-radius: 12px;
      overflow: hidden;
      backdrop-filter: blur(10px);
      border: 1px solid rgba(129, 140, 248, 0.2);
      transition: all 0.4s ease;
    }

    .project-card:hover {
      transform: translateY(-10px);
      border-color: rgba(124, 58, 237, 0.5);
      box-shadow: 0 15px 50px rgba(79, 70, 229, 0.4);
    }

    .project-image {
      position: relative;
      width: 100%;
      height: 250px;
      background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }

    .project-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.7);
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    .project-card:hover .project-overlay {
      opacity: 1;
    }

    .view-btn {
      padding: 0.8rem 2rem;
      background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
      color: #f3f4f6;
      border: none;
      border-radius: 8px;
      font-size: 1rem;
      font-weight: 500;
      cursor: pointer;
      transition: transform 0.3s ease;
    }

    .view-btn:hover {
      transform: scale(1.05);
    }

    .project-content {
      padding: 2rem;
    }

    .project-title {
      font-size: 1.5rem;
      color: #f3f4f6;
      margin-bottom: 1rem;
      font-weight: 600;
    }

    .project-description {
      font-size: 1rem;
      color: #9ca3af;
      line-height: 1.6;
      margin-bottom: 1.5rem;
    }

    .project-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .tag {
      padding: 0.4rem 1rem;
      background: rgba(79, 70, 229, 0.2);
      color: #a5b4fc;
      border-radius: 6px;
      font-size: 0.85rem;
      font-weight: 500;
      border: 1px solid rgba(129, 140, 248, 0.3);
    }

    @media (max-width: 768px) {
      .projects {
        padding: 4rem 1.5rem;
      }

      .section-title {
        font-size: 2.5rem;
      }

      .projects-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ProjectsComponent {
  projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with payment integration, inventory management, and real-time analytics.',
      tags: ['React', 'Node.js', 'PostgreSQL', 'Stripe']
    },
    {
      title: 'Task Management App',
      description: 'Collaborative project management tool with real-time updates, team chat, and advanced reporting features.',
      tags: ['Angular', 'Firebase', 'TypeScript']
    }
  ];
}
