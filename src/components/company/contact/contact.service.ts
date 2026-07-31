import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface ContactUsPayload {
  name: string;
  email: string;
  phone: string;
  notes: string;
}

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private readonly endpoint = `${environment.apiUrl}/api/public/contact-us`;

  constructor(private http: HttpClient) {}

  submitContactForm(payload: ContactUsPayload): Observable<any> {
    return this.http.post(this.endpoint, payload);
  }
}
