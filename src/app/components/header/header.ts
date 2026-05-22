import { Component, OnInit, AfterViewInit, OnDestroy, Inject, PLATFORM_ID, signal } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header implements OnInit, AfterViewInit, OnDestroy {
  protected readonly activeSection = signal<string>('home');
  protected readonly isScrolled = signal<boolean>(false);
  protected readonly isMobileMenuOpen = signal<boolean>(false);
  
  private observer: IntersectionObserver | null = null;
  private isBrowser: boolean;

  constructor(
    protected readonly themeService: ThemeService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    if (!this.isBrowser) return;

    // Track scroll to add border/glass style on scroll
    window.addEventListener('scroll', this.handleScroll);
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;

    // Set up intersection observer for sections
    this.setupIntersectionObserver();
  }

  ngOnDestroy(): void {
    if (!this.isBrowser) return;
    
    window.removeEventListener('scroll', this.handleScroll);
    if (this.observer) {
      this.observer.disconnect();
    }
  }

  private handleScroll = (): void => {
    this.isScrolled.set(window.scrollY > 20);
  };

  private setupIntersectionObserver(): void {
    const options = {
      root: null,
      rootMargin: '-30% 0px -60% 0px', // Trigger when section occupies the active viewport area
      threshold: 0
    };

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          this.activeSection.set(entry.target.id);
        }
      });
    }, options);

    // Observe all sections
    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => this.observer?.observe(section));
  }

  protected toggleMobileMenu(): void {
    this.isMobileMenuOpen.update(v => !v);
  }

  protected closeMobileMenu(): void {
    this.isMobileMenuOpen.set(false);
  }

  protected toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  protected scrollTo(sectionId: string): void {
    this.closeMobileMenu();
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      this.activeSection.set(sectionId);
    }
  }
}
