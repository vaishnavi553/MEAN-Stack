import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class RegisterComponent {

  email = '';
  password = '';
  errorMessage = '';
  isLoading = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onRegister() {
    this.isLoading = true;
    this.errorMessage = '';

    this.authService.register(this.email, this.password)
      .subscribe({
        next: () => {
          this.isLoading = false;
          alert('Registration successful! Please login.');
          this.router.navigate(['/login']);
        },
        error: (err) => {
          this.isLoading = false;

          // ✅ Show backend message
          if (err.error?.message) {
            this.errorMessage = err.error.message;
            alert(err.error.message);
          } else {
            this.errorMessage = 'Registration failed';
            alert('Registration failed');
          }
        }
      });
  }
}
