import { Component, OnInit, OnDestroy, Inject, PLATFORM_ID, signal } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-hero',
  imports: [CommonModule],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero implements OnInit, OnDestroy {
  protected readonly typedText = signal<string>('');
  
  private roles: string[] = [
    'Full Stack Developer',
    'MEAN/MERN Specialist',
    'Angular & Node.js Expert',
    'Software Engineer'
  ];
  
  private currentRoleIndex = 0;
  private currentCharacterIndex = 0;
  private isDeleting = false;
  private timer: any = null;
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    if (this.isBrowser) {
      this.tick();
    }
  }

  ngOnDestroy(): void {
    if (this.timer) {
      clearTimeout(this.timer);
    }
  }

  private tick(): void {
    const fullText = this.roles[this.currentRoleIndex];
    
    if (this.isDeleting) {
      // Remove character
      this.typedText.set(fullText.substring(0, this.currentCharacterIndex - 1));
      this.currentCharacterIndex--;
    } else {
      // Add character
      this.typedText.set(fullText.substring(0, this.currentCharacterIndex + 1));
      this.currentCharacterIndex++;
    }

    // Determine type speed
    let typingSpeed = 100;
    
    if (this.isDeleting) {
      typingSpeed /= 2; // Delete faster
    }

    // State changes
    if (!this.isDeleting && this.currentCharacterIndex === fullText.length) {
      // Pause at full text
      typingSpeed = 2000;
      this.isDeleting = true;
    } else if (this.isDeleting && this.currentCharacterIndex === 0) {
      this.isDeleting = false;
      this.currentRoleIndex = (this.currentRoleIndex + 1) % this.roles.length;
      typingSpeed = 500; // Pause before typing next role
    }

    this.timer = setTimeout(() => this.tick(), typingSpeed);
  }

  protected scrollTo(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
