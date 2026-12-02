
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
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

  // Get Direct and Indirect Members API
  getDirectIndirectMembers(customerId: string | number): Observable<any> {
    const params = new HttpParams().set('customerID', String(customerId).trim());
    return this.http.get<any>(
      `${this.baseUrl}/JGGGetDirectIndirectMembers`,
      { params }
    );
  }

  // Persist login session details
  saveLoginSession(data: any): void {
    if (!data) {
      return;
    }

    if (data.userId !== undefined && data.userId !== null) {
      localStorage.setItem('userId', String(data.userId));
    }
    if (data.username) {
      localStorage.setItem('username', String(data.username));
    }
    if (data.role) {
      localStorage.setItem('role', String(data.role));
    }
    if (data.memberId !== undefined && data.memberId !== null) {
      localStorage.setItem('memberId', String(data.memberId));
    }

    localStorage.setItem('user', JSON.stringify(data));
  }

  // Retrieve stored memberId
  getMemberId(): string | null {
    const memberId = localStorage.getItem('memberId');
    if (memberId && memberId.trim()) {
      return memberId.trim();
    }

    const userRaw = localStorage.getItem('user');
    if (!userRaw) {
      return null;
    }

    try {
      const user = JSON.parse(userRaw);
      if (user?.memberId !== undefined && user?.memberId !== null) {
        return String(user.memberId).trim() || null;
      }
    } catch {
      return null;
    }

    return null;
  }

  // Retrieve stored login session details
  getUserSession(): {
    userId: string | null;
    username: string | null;
    role: string | null;
    memberId: string | null;
  } {
    let parsed: any = null;
    const userRaw = localStorage.getItem('user');
    if (userRaw) {
      try {
        parsed = JSON.parse(userRaw);
      } catch {
        parsed = null;
      }
    }

    return {
      userId:
        localStorage.getItem('userId') ??
        (parsed?.userId !== undefined && parsed?.userId !== null
          ? String(parsed.userId)
          : null),
      username:
        localStorage.getItem('username') ??
        (parsed?.username ? String(parsed.username) : null),
      role:
        localStorage.getItem('role') ??
        (parsed?.role ? String(parsed.role) : null),
      memberId: this.getMemberId(),
    };
  }

  // Logout
  logout(): void {

    const keysToRemove = [
      'token',
      'user',
      'userId',
      'role',
      'loggedPersonID',
      'memberId',
      'username',
      'email'
    ];

    keysToRemove.forEach(key => {
      localStorage.removeItem(key);
    });

  }
}
