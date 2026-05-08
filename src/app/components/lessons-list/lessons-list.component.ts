import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { DataService } from '../../services/data.service';
import { Lesson } from '../../models/lesson.model';

@Component({
  selector: 'app-lessons-list',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule],
  templateUrl: './lessons-list.component.html',
  styleUrls: ['./lessons-list.component.scss']
})
export class LessonsListComponent implements OnInit {
  lessons: Lesson[] = [];

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.lessons = this.dataService.getLessons();
  }

  // פונקציית עזר לבדיקה אם השיעור התחיל
  isLessonStarted(startDate: Date): boolean {
    const today = new Date();
    return new Date(startDate) < today;
  }
}