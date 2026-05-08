import { Component, OnInit, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { Lesson } from '../../models/lesson.model';

// Angular Material Imports
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-add-registration',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule
  ],
  templateUrl: './add-registration.component.html',
  styleUrls: ['./add-registration.component.scss']
})
export class AddRegistrationComponent implements OnInit {
  registrationForm: FormGroup;
  isViewMode: boolean = false;
  lessons: Lesson[] = []; // הגדרת מערך השיעורים

  constructor(
    private fb: FormBuilder,
    private dataService: DataService, // הזרקת השירות חסרה כאן
    private dialogRef: MatDialogRef<AddRegistrationComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any 
  ) {
    // יצירת מבנה הטופס
    this.registrationForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      phone: ['', Validators.required],
      idNumber: ['', Validators.required],
      lessonName: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    // 1. טעינת רשימת השיעורים מה-Service
    this.lessons = this.dataService.getLessons();

    // 2. בדיקה האם הועברו נתונים לצפייה (מצב פרטים)
    if (this.data && this.data.registration) {
      this.isViewMode = !!this.data.isViewMode;
      
      // הזרקת הנתונים לתוך השדות בטופס
      this.registrationForm.patchValue(this.data.registration);

      // 3. אם זה מצב צפייה - ננעל את כל הטופס
      if (this.isViewMode) {
        this.registrationForm.disable();
      }
    }
  }

  onSubmit(): void {
    if (this.registrationForm.valid) {
      // מחזירים את ערכי הטופס (גם אם השדות במצב disabled, משתמשים ב-getRawValue)
      this.dialogRef.close(this.registrationForm.getRawValue());
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}