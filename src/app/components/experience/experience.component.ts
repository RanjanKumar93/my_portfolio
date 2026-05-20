import { Component } from '@angular/core';

type TimelineItem = {
  duration: string;
  title: string;
  subtitle: string;
  description: string;
};

@Component({
  selector: 'app-experience',
  standalone: true,
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss',
})
export class ExperienceComponent {
  protected readonly timeline: TimelineItem[] = [
    {
      duration: '2025 - Present',
      title: 'Freelance Web Developer',
      subtitle: 'Independent Projects',
      description: 'Designing and developing responsive portfolio sites, dashboards, and business web applications with Angular and modern UI systems.',
    },
    {
      duration: '2022 - 2026',
      title: 'B.Tech in Computer Science',
      subtitle: 'Savitribai Phule Pune University',
      description: 'Studied software engineering fundamentals, databases, web development, object-oriented programming, and full-stack application design.',
    },
    {
      duration: '2024',
      title: 'Full-Stack Training',
      subtitle: 'Angular, Spring Boot, MySQL',
      description: 'Built practical projects covering REST APIs, authentication flows, reusable frontend components, and relational database modeling.',
    },
  ];
}
