import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RequestDemoService } from './request-demo.service';
import { AnalyticsService } from '../../app/services/analytics.service';

@Component({
  selector: 'app-request-demo',
  templateUrl: './request-demo.component.html',
  styleUrls: [],
  encapsulation: ViewEncapsulation.None
})
export class RequestDemoComponent implements OnInit {
  demoForm!: FormGroup;
  submitting = false;
  submitSuccess = false;
  submitError = '';

  constructor(
    private fb: FormBuilder,
    private requestDemoService: RequestDemoService,
    private analytics: AnalyticsService
  ) {}

  ngOnInit(): void {
    this.demoForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      email: ['', [Validators.required, Validators.email]],
      role: ['', [Validators.required, Validators.maxLength(100)]],
      company: ['', [Validators.required, Validators.maxLength(100)]],
      cropType: ['', [Validators.required, Validators.maxLength(100)]],
      phone: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(15), Validators.pattern(/^\+?[0-9\s\-()]+$/)]],
      notes: ['', [Validators.required, Validators.maxLength(5000)]]
    });
  }

  get f() {
    return this.demoForm.controls;
  }

  onSubmit(): void {
    if (this.demoForm.invalid) {
      this.demoForm.markAllAsTouched();
      return;
    }

    this.submitting = true;
    this.submitSuccess = false;
    this.submitError = '';

    this.requestDemoService.submitDemoRequest(this.demoForm.value).subscribe({
      next: () => {
        this.submitting = false;
        this.submitSuccess = true;
        this.demoForm.reset();
        this.analytics.trackEvent('form_submit', 'request_demo');
      },
      error: (err) => {
        this.submitting = false;
        this.submitError = err?.error?.message || 'Something went wrong. Please try again later.';
      }
    });
  }
}
