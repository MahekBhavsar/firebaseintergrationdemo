import { Component, effect, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { StudentService, Student } from '../shared/student-service';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './forms.html',
  styleUrl:'./forms.css'
})
export class Form {
  private service = inject(StudentService);
  private fb = inject(FormBuilder);

  editMode = signal(false);
  selectedId = signal<string | null>(null);

  form = this.fb.group({
    name: ['', Validators.required],
    rollNo: ['', Validators.required],
    course: ['', Validators.required]
  });

  constructor() {
    effect(() => {
      const student = this.service.selectedStudent();
      if (student) {
        this.form.patchValue(student);
        this.editMode.set(true);
        this.selectedId.set(student.id!);
      }
    });
  }

  async submit() {
    if (this.form.invalid) return;

    const data = this.form.getRawValue() as Student;

    if (this.editMode()) {
      await this.service.updateStudent(this.selectedId()!, data);
    } else {
      await this.service.addStudent(data);
    }

    this.reset();
  }

  reset() {
    this.form.reset();
    this.editMode.set(false);
    this.selectedId.set(null);
    this.service.clearEdit();
  }
}
