import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

type SocialLink = {
  label: string;
  href: string;
  icon: string;
};

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  private readonly fb = inject(FormBuilder);

  protected submitted = false;
  protected successMessage = '';

  protected readonly contactForm = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required]],
  });

  protected readonly socials: SocialLink[] = [
    { label: 'GitHub', href: 'https://github.com/', icon: 'fa-brands fa-github' },
    { label: 'LinkedIn', href: 'https://linkedin.com/', icon: 'fa-brands fa-linkedin-in' },
    { label: 'Email', href: 'mailto:rahul@example.com', icon: 'fa-solid fa-envelope' },
  ];

  protected isInvalid(controlName: 'name' | 'email' | 'message'): boolean {
    const control = this.contactForm.controls[controlName];

    return control.invalid && (control.touched || this.submitted);
  }

  protected onSubmit(): void {
    this.submitted = true;
    this.successMessage = '';

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    const name = this.contactForm.controls.name.value.trim() || 'there';
    this.successMessage = `Thanks, ${name}. Your message is ready to be connected to an email or API workflow.`;
    this.contactForm.reset();
    this.submitted = false;
  }
}
