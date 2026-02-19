import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient)
  private readonly host = 'http://localhost:8000/api'

  register(user: any) {
    const url = this.host + '/register'
    return this.http.post(url, user)
  }

  sendVerificationToken(token: string) {
    const url = this.host + '/verify-email/' + token
    return this.http.get(url)
  }
}
