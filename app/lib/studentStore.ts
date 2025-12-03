import { create } from 'zustand';

interface BehaviourEvent {
  id?: string;
  date: string;
  description?: string;
  event?: string;
  type: string;
  level?: number;
}

interface Detention {
  id?: string;
  date: string;
  reason?: string;
}

interface Student {
  id: string;
  name: string;
  year?: string;
  class?: string;
  behaviour?: BehaviourEvent[];
  detentions?: Detention[];
}

interface StudentStore {
  students: Student[];
  addStudent: (name: string, year: string, class_: string) => void;
  updateName: (id: string, newName: string) => void;
  addBehaviour: (studentId: string, behaviour: BehaviourEvent) => void;
  addDetention: (studentId: string, detention: Detention) => void;
}

export const useStudentStore = create<StudentStore>((set: any) => {
  // Initialize from localStorage
  const initStudents = (): Student[] => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('students');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {
          return [];
        }
      }
    }
    return [];
  };

  return {
    students: initStudents(),
    addStudent: (name: string, year: string, class_: string) => {
      set((state: StudentStore) => {
        const newStudent: Student = {
          id: Date.now().toString(),
          name,
          year,
          class: class_,
          behaviour: [],
          detentions: [],
        };
        const updated = [...state.students, newStudent];
        if (typeof window !== 'undefined') {
          localStorage.setItem('students', JSON.stringify(updated));
        }
        return { students: updated };
      });
    },
    updateName: (id: string, newName: string) => {
      set((state: StudentStore) => {
        const updated = state.students.map((s: Student) =>
          s.id === id ? { ...s, name: newName } : s
        );
        if (typeof window !== 'undefined') {
          localStorage.setItem('students', JSON.stringify(updated));
        }
        return { students: updated };
      });
    },
    addBehaviour: (studentId: string, behaviour: BehaviourEvent) => {
      set((state: StudentStore) => {
        const updated = state.students.map((s: Student) =>
          s.id === studentId
            ? {
                ...s,
                behaviour: [
                  { ...behaviour, id: behaviour.id || Date.now().toString(), date: behaviour.date || new Date().toISOString() },
                  ...(s.behaviour || []),
                ],
              }
            : s
        );
        if (typeof window !== 'undefined') {
          localStorage.setItem('students', JSON.stringify(updated));
        }
        return { students: updated };
      });
    },
    addDetention: (studentId: string, detention: Detention) => {
      set((state: StudentStore) => {
        const updated = state.students.map((s: Student) =>
          s.id === studentId
            ? {
                ...s,
                detentions: [
                  { ...detention, id: detention.id || Date.now().toString(), date: detention.date || new Date().toISOString() },
                  ...(s.detentions || []),
                ],
              }
            : s
        );
        if (typeof window !== 'undefined') {
          localStorage.setItem('students', JSON.stringify(updated));
        }
        return { students: updated };
      });
    },
  };
});
