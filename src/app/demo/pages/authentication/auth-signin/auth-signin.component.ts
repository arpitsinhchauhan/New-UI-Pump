import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { NotificationService } from 'src/app/services/notification.service';
import { UserServiceService } from 'src/app/services/user-service.service';

@Component({
  selector: 'app-auth-signin',
  templateUrl: './auth-signin.component.html',
  styleUrls: ['./auth-signin.component.scss']
})
export class AuthSigninComponent implements OnInit {

  loginForm!: FormGroup;
  data: any = [];
  dataArray!: any[];
  error: string = '';
  username: string = '';
  password: string = '';
  showPassword: boolean = false;
  loginError: string = '';

  constructor(private user: UserServiceService, private notificationService: NotificationService,
    private fb: FormBuilder, private router: Router) {
  }

  ngOnInit() {
    this.createForm();
    if (localStorage.token) {
      (localStorage.token);
      localStorage.removeItem("token");
      (localStorage.token);
    }
  }

  createForm() {
    this.loginForm = this.fb.group(
      {
        username: [{ value: '' }],
        password: [{ value: '' }],
      }
    );
    this.loginForm.patchValue({
      username: '',
      password: '',
    });
  }

  onLogin(): void {
    const username = this.loginForm.get('username')?.value;
    const password = this.loginForm.get('password')?.value;
    if (!username || !password) {
      this.notificationService.failure("Please enter username and password.");
      return;
    }
    this.user.loginIN(username, password).subscribe(
      (response) => {
        console.log(response);
        // this.authService.setNozzleValues(response.xpPetrolNozzle, response.powerDieselNozzle);
        localStorage.setItem('token', response.token);
        localStorage.setItem('role', response.role);
        localStorage.setItem('username', response.username);
        localStorage.setItem('firstName', response.firstName);
        localStorage.setItem('lastName', response.lastName);
        if (response.token) {
          this.user.setUserId(response.userId);
          localStorage.setItem('userId', response.userId);
          localStorage.setItem('token', response.token);
          localStorage.setItem('role', response.role);
          if (response.role === 'user') {
            this.router.navigate(['/dashboard/default']);
          } else if (response.role === 'admin') {
            this.router.navigate(['/User']);
          } else {
            this.notificationService.failure("Unknown role. Please contact admin.");
          }
        } else {
          this.notificationService.failure("Please enter correct username and password.");
        }
      },
      (error) => {
        this.notificationService.failure("Server Close? Start the Server:");
      }
    );
  }
}



