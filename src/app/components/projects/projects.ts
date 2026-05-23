import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  title: string;
  description: string;
  category: 'Full Stack' | 'Frontend' | 'Backend';
  tags: string[];
  githubUrl: string;
  liveUrl: string;
  imageUrl: string; // Simulated path
}

@Component({
  selector: 'app-projects',
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  protected readonly activeFilter = signal<string>('All');
  
  protected readonly projects = signal<Project[]>([
    {
      title: 'MEAN DevFlow',
      description: 'A full-stack developer forum and collaboration workspace featuring real-time Q&A threads, advanced search indexing, and a rich markdown text editor.',
      category: 'Full Stack',
      tags: ['Angular', 'Node.js', 'Express', 'MongoDB', 'JWT'],
      githubUrl: 'https://github.com/manojreddy/devflow',
      liveUrl: 'https://devflow-demo.manojreddy.dev',
      imageUrl: 'devflow'
    },
    {
      title: 'Zenith Kanban Board',
      description: 'An interactive agile project management dashboard featuring customizable sprint lists, drag-and-drop task boards, and analytical productivity charts.',
      category: 'Full Stack',
      tags: ['Angular', 'RxJS', 'Node.js', 'Express', 'MongoDB'],
      githubUrl: 'https://github.com/manojreddy/zenith-kanban',
      liveUrl: 'https://zenith-kanban.manojreddy.dev',
      imageUrl: 'zenith'
    },
    {
      title: 'Apex E-Commerce Engine',
      description: 'A robust multi-vendor store API containing complete secure checkout simulation, Stripe gateway mocks, and advanced merchant analytical dashboards.',
      category: 'Backend',
      tags: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'Stripe Mocks'],
      githubUrl: 'https://github.com/manojreddy/apex-api',
      liveUrl: 'https://apex-api.manojreddy.dev',
      imageUrl: 'apex'
    },
    {
      title: 'Aura Premium Dashboard',
      description: 'A high-end, responsive client-portal dashboard UI featuring modular widgets, customized glassmorphic charts, and dynamic dark/light mode toggle animations.',
      category: 'Frontend',
      tags: ['Angular', 'SCSS', 'Signals', 'RxJS', 'ChartJS Mocks'],
      githubUrl: 'https://github.com/manojreddy/aura-dashboard',
      liveUrl: 'https://aura-dashboard.manojreddy.dev',
      imageUrl: 'aura'
    }
  ]);

  protected readonly filteredProjects = computed(() => {
    const filter = this.activeFilter();
    const allProjects = this.projects();
    
    if (filter === 'All') {
      return allProjects;
    }
    
    return allProjects.filter(p => p.category === filter);
  });

  protected readonly filters = signal<string[]>(['All', 'Full Stack', 'Frontend', 'Backend']);

  protected setFilter(filter: string): void {
    this.activeFilter.set(filter);
  }
}
