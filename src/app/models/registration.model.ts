export interface Registration {
    firstName: string;
    lastName: string;
    phone: string;
    idNumber: string;    // מספר זהות
    lessonName: string;  // לאיזה שיעור היא נרשמה
    price: number;
    isPaid: boolean;     // האם שולם (נדרש עבור האתגר של הדגשת שורות)
}