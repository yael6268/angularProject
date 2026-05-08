import { Injectable } from '@angular/core';
import { User } from '../models/user.model';
import { Lesson } from '../models/lesson.model';
import { Registration } from '../models/registration.model';
@Injectable({
  providedIn: 'root'
})
export class DataService {
// רשימת משתמשים לכניסה למערכת
  users: User[] = [
    { id: 1, username: 'admin', password: '123', role: 'מזכירה' },
    { id: 2, username: 'teacher1', password: '123', role: 'מורה' }
  ];

  // רשימת שיעורים להצגה בגלריה
  lessons: Lesson[] = [
    { id: 1, name: 'פילאטיס', teacherName: 'מיכל', sessions: 12, startDate: new Date('2024-01-01'), price: 350, day: 'שני', hour: '10:00' },
    { id: 2, name: 'יוגה גמישות', teacherName: 'נעה', sessions: 10, startDate: new Date('2024-02-15'), price: 400, day: 'רביעי', hour: '17:00' },
    { id: 3, name: 'אירובי', teacherName: 'דנה', sessions: 15, startDate: new Date('2023-12-01'), price: 300, day: 'חמישי', hour: '19:00' },
    { id: 4, name: 'זומבה', teacherName: 'רחל', sessions: 8, startDate: new Date('2027-05-20'), price: 250, day: 'שלישי', hour: '20:00' }
  ];

  // רשימת נרשמות לטבלה (כולל כאלו שטרם שילמו לאתגר הבונוס)
  registrations: Registration[] = [
    { firstName: 'רבקה', lastName: 'כהן', phone: '050-1234567', idNumber: '123456789', lessonName: 'פילאטיס', price: 350, isPaid: true },
    { firstName: 'שרה', lastName: 'לוי', phone: '052-7654321', idNumber: '987654321', lessonName: 'פילאטיס', price: 350, isPaid: false },
    { firstName: 'חנה', lastName: 'ישראלי', phone: '054-1112223', idNumber: '444555666', lessonName: 'יוגה גמישות', price: 400, isPaid: true },
    { firstName: 'מרים', lastName: 'אברהם', phone: '058-9998887', idNumber: '222333444', lessonName: 'אירובי', price: 300, isPaid: false },
    { firstName: 'לאה', lastName: 'מזרחי', phone: '053-4445556', idNumber: '555666777', lessonName: 'זומבה', price: 250, isPaid: true },
    { firstName: 'אסתר', lastName: 'פרץ', phone: '050-0001112', idNumber: '888999000', lessonName: 'פילאטיס', price: 350, isPaid: true }
  ];
  constructor() {
  }
  getLessons() { return this.lessons; }
  getRegistrations() { return this.registrations; }
   // בתוך DataService
private loggedIn = false;

login(user: any) {
  if(user && user.username && user.password) {
    this.loggedIn = true;
    return true;
  }
  return false;
}

isUserLoggedIn() {
  return this.loggedIn;
}

logout() {
  this.loggedIn = false;
}
}
