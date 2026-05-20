import { Component } from '@angular/core';

type Project = {
  title: string;
  description: string;
  technologies: string[];
  liveUrl: string;
  repoUrl: string;
};

@Component({
  selector: 'app-projects',
  standalone: true,
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  protected readonly projects: Project[] = [
    {
      title: 'TaskFlow Dashboard',
      description: 'A responsive productivity dashboard with analytics widgets, task filters, and crisp Angular component architecture.',
      technologies: ['Angular', 'TypeScript', 'SCSS'],
      liveUrl: '#',
      repoUrl: '#',
    },
    {
      title: 'ShopEase API Portal',
      description: 'A full-stack commerce admin experience connected to REST APIs with clean data states and reusable UI patterns.',
      technologies: ['Angular', 'Spring Boot', 'MySQL'],
      liveUrl: '#',
      repoUrl: '#',
    },
    {
      title: 'Portfolio CMS',
      description: 'A lightweight content management interface for publishing projects, case studies, and developer updates.',
      technologies: ['Angular', 'Firebase', 'Git'],
      liveUrl: '#',
      repoUrl: '#',
    },
  ];
}
