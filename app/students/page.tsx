"use client";

import { useState, useEffect } from "react";
import { useStudentStore } from "../lib/studentStore";

export default function StudentsPage() {
  const { students, updateName } = useStudentStore();
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState<any>(null);
  const [editName, setEditName] = useState("");

  const filtered = students.filter((s) => s.name.toLowerCase().includes(q.toLowerCase()) || (s.id||"").toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    if (selected) setEditName(selected.name);
  }, [selected]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Students</h1>
        <input
          className="border rounded px-3 py-2"
          placeholder="Search by name or id..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

      <div className="bg-white rounded shadow overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-blue-50">
            <tr>
              <th className="text-left px-4 py-3">Name</th>
              <th className="text-left px-4 py-3">Year</th>
              <th className="text-left px-4 py-3">Class</th>
              <th className="text-left px-4 py-3">Behaviour</th>
              <th className="text-left px-4 py-3">Detentions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s) => (
              <tr key={s.id} className={`${(s.detentions || []).length > 0 ? "bg-red-50" : ""} hover:bg-slate-50 cursor-pointer`} onClick={() => setSelected(s)}>
                <td className={`px-4 py-3 ${ (s.detentions||[]).length > 0 ? "text-red-700 font-semibold" : "" }`}>{s.name}</td>
                <td className="px-4 py-3">{s.year || "-"}</td>
                <td className="px-4 py-3">{s.class || "-"}</td>
                <td className="px-4 py-3">{(s.behaviour||[]).length}</td>
                <td className="px-4 py-3">{(s.detentions||[]).length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-40" onClick={() => setSelected(null)}>
          <div className="bg-white rounded p-6 w-96" onClick={(e) => e.stopPropagation()}>
            <h2 className="font-bold text-xl mb-3">Edit Student</h2>

            <label className="text-sm text-gray-600">Name</label>
            <input className="w-full border rounded px-3 py-2 mt-1" value={editName} onChange={(e) => setEditName(e.target.value)} />

            <div className="flex justify-end gap-2 mt-4">
              <button className="px-4 py-2 bg-gray-200 rounded" onClick={() => setSelected(null)}>Cancel</button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={() => { updateName(selected.id, editName); setSelected(null); }}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
