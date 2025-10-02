import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="header" [class.scrolled]="isScrolled">
      <div class="header-container">
        <div class="profile-section">
          <div class="avatar">
            <span class="avatar-text">N</span>
          </div>
          <div class="profile-info">
            <h1 class="name">Naseer</h1>
            <p class="tagline">Software Developer</p>
          </div>
        </div>

        <nav class="nav" [class.mobile-open]="mobileMenuOpen">
          <a href="#hero" class="nav-link" (click)="closeMenu()">Home</a>
          <a href="#about" class="nav-link" (click)="closeMenu()">About</a>
          <a href="#skills" class="nav-link" (click)="closeMenu()">Skills</a>
          <a href="#experience" class="nav-link" (click)="closeMenu()">Experience</a>
          <a href="#education" class="nav-link" (click)="closeMenu()">Education</a>
          <a href="#projects" class="nav-link" (click)="closeMenu()">Projects</a>
          <a href="#contact" class="nav-link" (click)="closeMenu()">Contact</a>
        </nav>

        <button class="mobile-menu-btn" (click)="toggleMenu()">
          <span class="hamburger" [class.open]="mobileMenuOpen"></span>
        </button>
      </div>
    </header>
  `,
  styles: [`
    .header {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      z-index: 1000;
      background: rgba(17, 24, 39, 0.7);
      backdrop-filter: blur(10px);
      transition: all 0.3s ease;
      border-bottom: 1px solid rgba(129, 140, 248, 0.1);
    }

    .header.scrolled {
      background: rgba(17, 24, 39, 0.95);
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
      border-bottom-color: rgba(129, 140, 248, 0.2);
    }

    .header-container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 1rem 2rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .profile-section {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .avatar {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 15px rgba(79, 70, 229, 0.4);
      border: 2px solid rgba(129, 140, 248, 0.3);
      transition: all 0.3s ease;
    }

    .avatar:hover {
      transform: scale(1.05);
      box-shadow: 0 6px 20px rgba(79, 70, 229, 0.6);
    }

    .avatar-text {
      font-size: 1.5rem;
      font-weight: 600;
      color: #f3f4f6;
    }

    .profile-info {
      display: flex;
      flex-direction: column;
    }

    .name {
      font-size: 1.3rem;
      font-weight: 600;
      color: #f3f4f6;
      margin: 0;
      line-height: 1.2;
    }

    .tagline {
      font-size: 0.85rem;
      color: #9ca3af;
      margin: 0;
    }

    .nav {
      display: flex;
      gap: 2rem;
      align-items: center;
    }

    .nav-link {
      color: #d1d5db;
      text-decoration: none;
      font-size: 1rem;
      font-weight: 500;
      transition: all 0.3s ease;
      position: relative;
      padding: 0.5rem 0;
    }

    .nav-link::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 0;
      height: 2px;
      background: linear-gradient(90deg, #4f46e5 0%, #7c3aed 100%);
      transition: width 0.3s ease;
    }

    .nav-link:hover {
      color: #818cf8;
    }

    .nav-link:hover::after {
      width: 100%;
    }

    .mobile-menu-btn {
      display: none;
      background: none;
      border: none;
      cursor: pointer;
      padding: 0.5rem;
    }

    .hamburger {
      display: block;
      width: 28px;
      height: 2px;
      background: #f3f4f6;
      position: relative;
      transition: all 0.3s ease;
    }

    .hamburger::before,
    .hamburger::after {
      content: '';
      position: absolute;
      width: 28px;
      height: 2px;
      background: #f3f4f6;
      transition: all 0.3s ease;
    }

    .hamburger::before {
      top: -8px;
    }

    .hamburger::after {
      top: 8px;
    }

    .hamburger.open {
      background: transparent;
    }

    .hamburger.open::before {
      top: 0;
      transform: rotate(45deg);
    }

    .hamburger.open::after {
      top: 0;
      transform: rotate(-45deg);
    }

    @media (max-width: 768px) {
      .header-container {
        padding: 1rem 1.5rem;
      }

      .mobile-menu-btn {
        display: block;
      }

      .nav {
        position: fixed;
        top: 75px;
        right: 0;
        width: 100%;
        max-width: 300px;
        background: rgba(31, 41, 55, 0.98);
        backdrop-filter: blur(10px);
        flex-direction: column;
        gap: 0;
        padding: 2rem;
        border-left: 1px solid rgba(129, 140, 248, 0.2);
        border-bottom: 1px solid rgba(129, 140, 248, 0.2);
        transform: translateX(100%);
        transition: transform 0.3s ease;
        box-shadow: -4px 4px 20px rgba(0, 0, 0, 0.3);
      }

      .nav.mobile-open {
        transform: translateX(0);
      }

      .nav-link {
        padding: 1rem 0;
        width: 100%;
        border-bottom: 1px solid rgba(129, 140, 248, 0.1);
      }

      .nav-link:last-child {
        border-bottom: none;
      }

      .profile-info {
        display: none;
      }

      .avatar {
        width: 45px;
        height: 45px;
      }

      .avatar-text {
        font-size: 1.3rem;
      }
    }
  `]
})
export class HeaderComponent {
  isScrolled = false;
  mobileMenuOpen = false;

  @HostListener('window:scroll')
  onScroll() {
    this.isScrolled = window.scrollY > 50;
  }

  toggleMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMenu() {
    this.mobileMenuOpen = false;
  }
}
