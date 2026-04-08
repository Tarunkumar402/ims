import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  studentUrl = 'https://62b9299dff109cd1dc8ca34f.mockapi.io/students';

  constructor(private http: HttpClient) {}

  getStudents() {
    return this.http.get(this.studentUrl);
  }

  deleteStudent(id: any) {
    return this.http.delete(`${this.studentUrl}/${id}`);
  }
}