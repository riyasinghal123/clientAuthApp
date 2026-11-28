
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);

  private readonly baseUrl =
    'https://spanomtechnology.in/UserCallAPI/api/JantaGlobalGroup';

  // Register API
  register(data: any): Observable<any> {
    return this.http.post<any>(
      `${this.baseUrl}/JGGRegister`,
      data
    );
  }

  // Verify OTP API
  verifyOtp(data: { email: string; otp: string }): Observable<any> {
    return this.http.post<any>(
      `${this.baseUrl}/JGGVerifyOTP`,
      data
    );
  }

  // Login API
  login(data: any): Observable<any> {
    return this.http.post<any>(
      `${this.baseUrl}/JGGLogin`,
      data
    );
  }

  // Logout
  logout(): void {

    const keysToRemove = [
      'token',
      'user',
      'userId',
      'role',
      'loggedPersonID',
      'username',
      'email'
    ];

    keysToRemove.forEach(key => {
      localStorage.removeItem(key);
    });

  }
}
