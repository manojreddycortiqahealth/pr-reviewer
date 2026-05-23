import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Skill {
  name: string;
  level: number; // percentage
}

interface SkillCategory {
  title: string;
  icon: string;
  skills: Skill[];
}

@Component({
  selector: 'app-skills',
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {
  protected readonly categories = signal<SkillCategory[]>([
    {
      title: 'Frontend Development',
      icon: '💻',
      skills: [
        { name: 'Angular', level: 92 },
        { name: 'TypeScript', level: 90 },
        { name: 'HTML5 & CSS3 / SCSS', level: 95 },
        { name: 'RxJS (Reactive Extensions)', level: 85 },
        { name: 'State Management (NgRx/Signals)', level: 88 }
      ]
    },
    {
      title: 'Backend Engineering',
      icon: '⚙️',
      skills: [
        { name: 'Node.js', level: 90 },
        { name: 'Express.js', level: 92 },
        { name: 'RESTful API Design', level: 94 },
        { name: 'JSON Web Tokens & Auth', level: 88 },
        { name: 'Microservices & WebSockets', level: 75 }
      ]
    },
    {
      title: 'Databases & Integration',
      icon: '💾',
      skills: [
        { name: 'MongoDB & Mongoose', level: 90 },
        { name: 'PostgreSQL / SQL', level: 80 },
        { name: 'Redis Caching', level: 72 },
        { name: 'Database Schema Modeling', level: 88 },
        { name: 'Aggregations & Index Tuning', level: 85 }
      ]
    },
    {
      title: 'DevOps & Tooling',
      icon: '🛠️',
      skills: [
        { name: 'Git & GitHub Workflows', level: 90 },
        { name: 'Docker Containers', level: 78 },
        { name: 'AWS Cloud Services', level: 75 },
        { name: 'CI/CD Pipelines', level: 80 },
        { name: 'NPM & Build Optimization', level: 85 }
      ]
    }
  ]);
}
