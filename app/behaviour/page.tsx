"use client";

import { useState } from "react";
import { useStudentStore } from "../lib/studentStore";

export default function BehaviourPage() {
  const { students, addBehaviour } = useStudentStore();
  const [showAdd, setShowAdd] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Behaviour</h1>
        <button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={() => setShowAdd(true)}>+ Add Behaviour</button>
      </div>

      <div className="bg-white rounded shadow overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-blue-50">
            <tr>
              <th className="text-left px-4 py-3">Student</th>
              <th className="text-left px-4 py-3">Event</th>
              <th className="text-left px-4 py-3">Type</th>
              <th className="text-left px-4 py-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {students.flatMap((s) =>
              (s.behaviour || []).map((b) => (
                <tr key={b.id || b.date + s.id}>
                  <td className="px-4 py-3">{s.name}</td>
                  <td className="px-4 py-3">{b.description || b.event || "-"}</td>
                  <td className="px-4 py-3">{b.type}</td>
                  <td className="px-4 py-3">{new Date(b.date).toLocaleString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showAdd && <AddBehaviourModal onClose={() => setShowAdd(false)} addBehaviour={addBehaviour} students={students} />}
    </div>
  );
}

function AddBehaviourModal({ onClose, addBehaviour, students }: { onClose: () => void; addBehaviour: any; students: any[] }) {
  const [studentId, setStudentId] = useState(students[0]?.id || "");
  const [type, setType] = useState("negative");
  const [desc, setDesc] = useState("");

  const save = () => {
    if (!studentId) return;
    addBehaviour(studentId, { type, description: desc || (type === "negative" ? "Negative behaviour" : "Positive behaviour"), level: type === "negative" ? -1 : 1 });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-40" onClick={onClose}>
      <div className="bg-white rounded p-6 w-96" onClick={(e) => e.stopPropagation()}>
        <h3 className="font-semibold text-lg">Add Behaviour Event</h3>

        <label className="block mt-3 text-sm">Student</label>
        <select value={studentId} onChange={(e) => setStudentId(e.target.value)} className="w-full border rounded px-2 py-2 mt-1">
          {students.map((s: any) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>

        <label className="block mt-3 text-sm">Type</label>
        <select value={type} onChange={(e) => setType(e.target.value)} className="w-full border rounded px-2 py-2 mt-1">
          <option value="negative">Negative</option>
          <option value="positive">Positive</option>
        </select>

        <label className="block mt-3 text-sm">Description</label>
        <input value={desc} onChange={(e) => setDesc(e.target.value)} className="w-full border rounded px-2 py-2 mt-1" placeholder="Short description" />

        <div className="flex justify-end gap-2 mt-4">
          <button className="px-4 py-2 bg-gray-200 rounded" onClick={onClose}>Cancel</button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={save}>Save</button>
        </div>
      </div>
    </div>
  );
}
