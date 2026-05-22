import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  description: string[];
  isCurrent: boolean;
}

@Component({
  selector: 'app-experience',
  imports: [CommonModule],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class Experience {
  protected readonly timeline = signal<ExperienceItem[]>([
    {
      role: 'Lead Full Stack Engineer',
      company: 'Cortiqa Health / Tech Corp',
      period: 'Jan 2024 - Present',
      description: [
        'Lead a cross-functional developer squad architecting enterprise-grade MEAN stack applications, boosting system throughput by 40%.',
        'Migrated massive angular routing schemas to modern Standalone APIs and Signals, improving app loading speeds by 35%.',
        'Established dockerized staging pipelines with automated CI/CD schedules on AWS EC2, reducing deployment times by 50%.'
      ],
      isCurrent: true
    },
    {
      role: 'Senior Software Engineer',
      company: 'Digital Solutions Inc.',
      period: 'Jul 2022 - Dec 2023',
      description: [
        'Designed high-performance, secure Express REST APIs with custom JSON Web Token workflows and complex role-based authorization layers.',
        'Refactored legacy MongoDB schemas, implementing index strategies and query modifications that reduced aggregation pipeline latency by 25%.',
        'Built a customized analytics dashboard displaying live merchant statistics, integrated via RxJS state management.'
      ],
      isCurrent: false
    },
    {
      role: 'Software Engineer',
      company: 'AppVenture Labs',
      period: 'Jun 2021 - Jun 2022',
      description: [
        'Developed reusable UI components in Angular, establishing client-side validation suites and complex reactive forms.',
        'Implemented real-time bidirectional alerts using Socket.io, enabling instantaneous user communication widgets.',
        'Collaborated closely with UX designers to ensure pixel-perfect, accessible layouts, matching strict WCAG standards.'
      ],
      isCurrent: false
    }
  ]);
}
