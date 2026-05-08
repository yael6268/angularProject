import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { AddRegistrationComponent } from '../add-registration/add-registration.component';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-registration-list',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatTableModule,
    MatIconModule,
    MatTooltipModule
  ],
  templateUrl: './registration-list.component.html',
  styleUrls: ['./registration-list.component.css']
})
export class RegistrationListComponent implements OnInit {
  registrations: any[] = [];
  displayedColumns: string[] = ['firstName', 'lastName', 'phone', 'idNumber', 'lessonName', 'isPaid', 'actions'];

  constructor(
    private dialog: MatDialog,
    private dataService: DataService
  ) {}

  ngOnInit(): void {
    this.loadRegistrations();
  }

  loadRegistrations(): void {
    this.registrations = this.dataService.getRegistrations();
  }

  openAddRegistrationDialog(): void {
    const dialogRef = this.dialog.open(AddRegistrationComponent, {
      width: '450px',
      direction: 'rtl',
      data: { 
        registration: null,
        isViewMode: false
      }
    });
    
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.registrations.push(result);
        this.loadRegistrations();
      }
    });
  }

  openViewDetailsDialog(data: any): void {
    this.dialog.open(AddRegistrationComponent, {
      width: '450px',
      direction: 'rtl',
      data: { 
        registration: data,
        isViewMode: true
      }
    });
  }

  deleteRegistration(index: number): void {
    this.registrations.splice(index, 1);
  }
}