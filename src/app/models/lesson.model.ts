export interface Lesson {
    id: number;
    name: string;        // שם השיעור
    teacherName: string; // שם המורה
    sessions: number;    // מספר מפגשים
    startDate: Date;     // תאריך התחלה
    price: number;       // מחיר
    day: string;         // יום (למשל: 'ראשון')
    hour: string;        // שעה (למשל: '18:00')
}