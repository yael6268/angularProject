import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar'; // ייבוא חובה
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { DataService } from './services/data.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule, 
    RouterOutlet, 
    RouterLink, 
    MatToolbarModule, 
    MatButtonModule, 
    MatIconModule
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  constructor(private dataService: DataService, private router: Router) {}

  // פונקציה שבודקת אם המשתמש מחובר (כדי להציג/להסתיר את ה-Toolbar)
  isLoggedIn(): boolean {
    return this.dataService.isUserLoggedIn(); 
  }

  logout(): void {
    this.dataService.logout(); // וודאי שיש פונקציה כזו ב-Service
    this.router.navigate(['/login']);
  }
}