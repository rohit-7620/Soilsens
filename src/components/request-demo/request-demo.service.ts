import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface RequestDemoPayload {
  name: string;
  email: string;
  role: string;
  company: string;
  cropType: string;
  phone: string;
  notes: string;
}

@Injectable({
  providedIn: 'root'
})
export class RequestDemoService {
  private readonly endpoint = `${environment.apiUrl}/api/public/request-demo`;

  constructor(private http: HttpClient) {}

  submitDemoRequest(payload: RequestDemoPayload): Observable<any> {
    return this.http.post(this.endpoint, payload);
  }
}
