import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentService, Student } from '../shared/student-service';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './student-list.html'
})
export class StudentList{
  private service = inject(StudentService);

  students = this.service.students;

  edit(student: Student) {
    this.service.startEdit(student);
  }

  delete(id: string) {
    if (confirm('Delete this student?')) {
      this.service.deleteStudent(id);
    }
  }
}
