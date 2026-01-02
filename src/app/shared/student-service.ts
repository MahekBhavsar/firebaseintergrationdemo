import { inject, Injectable, signal } from '@angular/core';
import {
  Firestore,
  collection,
  collectionData,
  addDoc,
  doc,
  updateDoc,
  deleteDoc
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';

export interface Student {
  id?: string;
  name: string;
  rollNo: string;
  course: string;
}

@Injectable({ providedIn: 'root' })
export class StudentService {
  private firestore = inject(Firestore);

  private studentsSignal = signal<Student[]>([]);
  students = this.studentsSignal.asReadonly();

  selectedStudent = signal<Student | null>(null);

  constructor() {
    const ref = collection(this.firestore, 'students');
    const data$ = collectionData(ref, { idField: 'id' }) as Observable<Student[]>;
    data$.subscribe(students => this.studentsSignal.set(students));
  }

  addStudent(data: Student) {
    return addDoc(collection(this.firestore, 'students'), data);
  }

  updateStudent(id: string, data: Partial<Student>) {
    const { id: _, ...payload } = data; // remove id
    return updateDoc(doc(this.firestore, 'students', id), payload);
  }

  deleteStudent(id: string) {
    return deleteDoc(doc(this.firestore, 'students', id));
  }

  startEdit(student: Student) {
    this.selectedStudent.set(student);
  }

  clearEdit() {
    this.selectedStudent.set(null);
  }
}
