import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ContactService } from './contact.service';
import { AnalyticsService } from '../../../app/services/analytics.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: [],
  encapsulation: ViewEncapsulation.None
})
export class ContactComponent implements OnInit {
  contactForm!: FormGroup;
  submitting = false;
  submitSuccess = false;
  submitError = '';

  constructor(
    private fb: FormBuilder,
    private contactService: ContactService,
    private analytics: AnalyticsService
  ) {}

  ngOnInit(): void {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(15), Validators.pattern(/^\+?[0-9\s\-()]+$/)]],
      notes: ['', [Validators.required, Validators.maxLength(5000)]]
    });
  }

  get f() {
    return this.contactForm.controls;
  }

  onSubmit(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.submitting = true;
    this.submitSuccess = false;
    this.submitError = '';

    this.contactService.submitContactForm(this.contactForm.value).subscribe({
      next: () => {
        this.submitting = false;
        this.submitSuccess = true;
        this.contactForm.reset();
        this.analytics.trackEvent('form_submit', 'contact_us');
      },
      error: (err) => {
        this.submitting = false;
        this.submitError = err?.error?.message || 'Something went wrong. Please try again later.';
      }
    });
  }
}
