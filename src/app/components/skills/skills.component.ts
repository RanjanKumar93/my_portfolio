import { Component } from '@angular/core';

type Skill = {
  name: string;
  level: string;
  icon: string;
};

@Component({
  selector: 'app-skills',
  standalone: true,
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss',
})
export class SkillsComponent {
  protected readonly skills: Skill[] = [
    { name: 'Angular', level: 'Advanced', icon: 'fa-brands fa-angular' },
    { name: 'TypeScript', level: 'Advanced', icon: 'fa-solid fa-code' },
    { name: 'HTML & CSS', level: 'Advanced', icon: 'fa-brands fa-html5' },
    { name: 'Spring Boot', level: 'Intermediate', icon: 'fa-brands fa-java' },
    { name: 'MySQL', level: 'Intermediate', icon: 'fa-solid fa-database' },
    { name: 'Git', level: 'Advanced', icon: 'fa-brands fa-git-alt' },
  ];
}
