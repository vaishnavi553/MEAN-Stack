import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,   // ✅ REQUIRED for *ngIf
    FormsModule,
    RouterModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class LoginComponent {

  email = '';
  password = '';
  errorMessage = '';
  isLoading = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onLogin() {
    this.isLoading = true;
    this.errorMessage = '';

    this.authService.login(this.email, this.password)
      .subscribe({
        next: (res) => {
          this.authService.saveToken(res.token);
          this.isLoading = false;
          this.router.navigate(['/tasks']);
        },
        error: () => {
          this.isLoading = false;
          this.errorMessage = 'Invalid email or password';
          alert("Invalid email or password");
        }
      });
  }
}




