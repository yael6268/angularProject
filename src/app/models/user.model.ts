export interface User {
    id: number;
    username: string;
    password: string;
    role: 'מורה' | 'מזכירה'; // הגדרה מדויקת לפי דרישות הפרויקט
}