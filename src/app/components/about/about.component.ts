import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  protected readonly focusAreas = ['Frontend Engineering', 'Backend APIs', 'UI/UX Craft'];
}
