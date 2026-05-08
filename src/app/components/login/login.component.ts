import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

// Angular Material Imports
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule, 
    ReactiveFormsModule, 
    MatCardModule, 
    MatFormFieldModule, 
    MatInputModule, 
    MatButtonModule,
    MatSnackBarModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private dataService: DataService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    // הגדרת הטופס עם ולידציה (חובה להזין ערך)
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      
      const { username, password } = this.loginForm.value;
      
      // חיפוש המשתמש ב-Service
      const user = this.dataService.users.find(u => u.username === username && u.password === password);

      if (user) {
        // עדכון סטטוס התחברות ב-Service
        this.dataService.login(user);
        
        // אם נמצא משתמש - ניתוב לפי התפקיד כפי שנדרש במסמך
        if (user.role === 'מזכירה') {
          this.router.navigate(['/registrations']);
        } else {
          this.router.navigate(['/lessons']);
        }
      } else {
        // הודעת שגיאה במקרה של נתונים לא נכונים
        this.snackBar.open('שם משתמש או סיסמה שגויים', 'סגור', { duration: 3000 });
      }
    }
  }
}