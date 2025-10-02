import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="contact">
      <div class="container">
        <h2 class="section-title">Get In Touch</h2>
        <div class="contact-content">
          <div class="contact-info">
            <h3>Let's Work Together</h3>
            <p>
              I'm always open to discussing new projects, creative ideas, or opportunities
              to be part of your vision.
            </p>
            <div class="info-items">
              <div class="info-item">
                <div class="info-icon">📧</div>
                <div class="info-text">
                  <div class="info-label">Email</div>
                  <div class="info-value">hello&#64;ahmadnaseer3313&#64;gmail.com</div>
                </div>
              </div>
              <div class="info-item">
                <div class="info-icon">📱</div>
                <div class="info-text">
                  <div class="info-label">Phone</div>
                  <div class="info-value">+91 8491015362</div>
                </div>
              </div>
              <div class="info-item">
                <div class="info-icon">📍</div>
                <div class="info-text">
                  <div class="info-label">Location</div>
                  <div class="info-value">Srinagar Kashmir, India</div>
                </div>
              </div>
            </div>
            <div class="social-links">
              <a href="#" class="social-link">GitHub</a>
              <a href="#" class="social-link">LinkedIn</a>
              <a href="#" class="social-link">Twitter</a>
            </div>
          </div>
          <form class="contact-form" (ngSubmit)="onSubmit()">
            <div class="form-group">
              <label for="name">Name</label>
              <input
                type="text"
                id="name"
                [(ngModel)]="formData.name"
                name="name"
                placeholder="Your name"
                required
              />
            </div>
            <div class="form-group">
              <label for="email">Email</label>
              <input
                type="email"
                id="email"
                [(ngModel)]="formData.email"
                name="email"
                placeholder="your.email@example.com"
                required
              />
            </div>
            <div class="form-group">
              <label for="message">Message</label>
              <textarea
                id="message"
                [(ngModel)]="formData.message"
                name="message"
                rows="5"
                placeholder="Tell me about your project..."
                required
              ></textarea>
            </div>
            <button type="submit" class="submit-btn">Send Message</button>
          </form>
        </div>
      </div>
      <footer class="footer">
        <p>&copy; 2025 Portfolio. Built with Angular.</p>
      </footer>
    </section>
  `,
  styles: [`
    .contact {
      min-height: 100vh;
      background: rgba(17, 24, 39, 0.95);
      padding: 6rem 2rem 2rem;
      position: relative;
    }

    .contact::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: radial-gradient(circle at 50% 50%, rgba(79, 70, 229, 0.15) 0%, transparent 50%);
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

    .contact-content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      margin-bottom: 4rem;
    }

    .contact-info h3 {
      font-size: 2rem;
      color: #f3f4f6;
      margin-bottom: 1.5rem;
      font-weight: 600;
    }

    .contact-info > p {
      font-size: 1.1rem;
      color: #9ca3af;
      line-height: 1.8;
      margin-bottom: 3rem;
    }

    .info-items {
      display: flex;
      flex-direction: column;
      gap: 2rem;
      margin-bottom: 3rem;
    }

    .info-item {
      display: flex;
      align-items: center;
      gap: 1.5rem;
    }

    .info-icon {
      font-size: 2rem;
      width: 60px;
      height: 60px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(79, 70, 229, 0.2);
      border-radius: 10px;
      border: 1px solid rgba(129, 140, 248, 0.3);
    }

    .info-text {
      flex: 1;
    }

    .info-label {
      font-size: 0.9rem;
      color: #9ca3af;
      margin-bottom: 0.3rem;
    }

    .info-value {
      font-size: 1.1rem;
      color: #f3f4f6;
      font-weight: 500;
    }

    .social-links {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .social-link {
      padding: 0.8rem 1.8rem;
      background: rgba(79, 70, 229, 0.2);
      color: #a5b4fc;
      text-decoration: none;
      border-radius: 8px;
      border: 1px solid rgba(129, 140, 248, 0.3);
      font-weight: 500;
      transition: all 0.3s ease;
    }

    .social-link:hover {
      background: rgba(79, 70, 229, 0.3);
      border-color: rgba(124, 58, 237, 0.5);
      transform: translateY(-2px);
    }

    .contact-form {
      background: rgba(55, 65, 81, 0.3);
      border-radius: 12px;
      padding: 3rem;
      backdrop-filter: blur(10px);
      border: 1px solid rgba(129, 140, 248, 0.2);
    }

    .form-group {
      margin-bottom: 1.8rem;
    }

    .form-group label {
      display: block;
      font-size: 1rem;
      color: #d1d5db;
      margin-bottom: 0.8rem;
      font-weight: 500;
    }

    .form-group input,
    .form-group textarea {
      width: 100%;
      padding: 1rem;
      background: rgba(31, 41, 55, 0.5);
      border: 1px solid rgba(129, 140, 248, 0.3);
      border-radius: 8px;
      color: #f3f4f6;
      font-size: 1rem;
      transition: all 0.3s ease;
      font-family: inherit;
    }

    .form-group input:focus,
    .form-group textarea:focus {
      outline: none;
      border-color: rgba(124, 58, 237, 0.6);
      background: rgba(31, 41, 55, 0.8);
      box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1);
    }

    .form-group textarea {
      resize: vertical;
      min-height: 120px;
    }

    .submit-btn {
      width: 100%;
      padding: 1.2rem;
      background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
      color: #f3f4f6;
      border: none;
      border-radius: 8px;
      font-size: 1.1rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .submit-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(79, 70, 229, 0.4);
    }

    .footer {
      text-align: center;
      padding: 2rem;
      color: #9ca3af;
      font-size: 0.95rem;
      border-top: 1px solid rgba(129, 140, 248, 0.1);
    }

    @media (max-width: 968px) {
      .contact {
        padding: 4rem 1.5rem 2rem;
      }

      .section-title {
        font-size: 2.5rem;
      }

      .contact-content {
        grid-template-columns: 1fr;
        gap: 3rem;
      }

      .contact-form {
        padding: 2rem;
      }
    }
  `]
})
export class ContactComponent {
  formData = {
    name: '',
    email: '',
    message: ''
  };

  onSubmit() {
    console.log('Form submitted:', this.formData);
    alert('Message sent! (This is a demo)');
    this.formData = { name: '', email: '', message: '' };
  }
}
