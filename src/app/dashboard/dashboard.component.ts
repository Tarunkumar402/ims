import { Component, OnInit } from '@angular/core';
import { ApiService } from '../api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  students: any = [];

  constructor(private api: ApiService, private router: Router) {}

  ngOnInit() {
    this.loadStudents();
  }

  loadStudents() {
    this.api.getStudents().subscribe((res: any) => {
      this.students = res;
    });
  }

  deleteStudent(id: any) {
    this.api.deleteStudent(id).subscribe(() => {
      alert('Deleted');
      this.loadStudents(); // refresh table
    });
  }

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/']);
  }

}