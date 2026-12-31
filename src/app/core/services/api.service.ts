import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:8080/api';

  getPublic() {
    return this.http.get(`${this.apiUrl}/public`, {
      responseType: 'text'
    });
  }

  getUser() {
    return this.http.get(`${this.apiUrl}/user`, {
      responseType: 'text'
    });
  }

  getAdmin() {
    return this.http.get(`${this.apiUrl}/admin`, {
      responseType: 'text'
    });
  }

  getProfile() {
    return this.http.get(`${this.apiUrl}/profile`, {
      responseType: 'text'
    });
  }
}