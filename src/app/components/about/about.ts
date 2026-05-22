import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface StatItem {
  value: string;
  label: string;
  desc: string;
}

interface StrengthItem {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-about',
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  protected readonly stats = signal<StatItem[]>([
    { value: '5+', label: 'Years Experience', desc: 'Crafting robust full-stack products' },
    { value: '30+', label: 'Projects Completed', desc: 'From custom MVPs to scale apps' },
    { value: '99%', label: 'Client Success Rate', desc: 'Delivering exceptional software standards' }
  ]);

  protected readonly strengths = signal<StrengthItem[]>([
    {
      icon: '🚀',
      title: 'Frontend Excellence',
      description: 'Creating visually stunning, accessible, and fast web applications in Angular using modern state management and micro-interactions.'
    },
    {
      icon: '⚙️',
      title: 'Robust Backend APIs',
      description: 'Architecting secure RESTful APIs and real-time microservices using Node.js, Express, and modern JWT authentication.'
    },
    {
      icon: '💾',
      title: 'Database & Scale',
      description: 'Structuring MongoDB databases with schema modeling, high-speed aggregation pipelines, and query index tuning.'
    }
  ]);
}
