"use client";

import { useEffect, useState } from "react";
import { eventBus } from "./lib/eventBus";
import { useStudentStore } from "./lib/studentStore";

export default function DashboardPage() {
  const { students } = useStudentStore();
  const [latest, setLatest] = useState<any>(null);
  const [lockdown, setLockdown] = useState(false);
  const [urgentCount, setUrgentCount] = useState(0);

  useEffect(() => {
    const loadPA = () => {
      const log = JSON.parse(localStorage.getItem("pa_log") || "[]");
      setLatest(log[0] || null);
      setUrgentCount(log.filter((x: any) => (x.priority || "").toLowerCase() === "urgent").length);
    };
    const syncLock = () => {
      const lock = JSON.parse(localStorage.getItem("pa_lockdown") || "false");
      setLockdown(Boolean(lock));
    };

    loadPA();
    syncLock();

    const onPosted = () => {
      loadPA();
      syncLock();
    };

    eventBus.on("pa:posted", onPosted);
    window.addEventListener("storage", onPosted);

    return () => {
      eventBus.off("pa:posted", onPosted);
      window.removeEventListener("storage", onPosted);
    };
  }, []);

  const totalStudents = students.length;
  const totalBehaviourEvents = students.reduce((sum: number, s: any) => sum + (s.behaviour?.length || 0), 0);
  const totalDetentions = students.reduce((sum: number, s: any) => sum + ((s.detentions || []).length || 0), 0);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>

      {lockdown && (
        <div className="p-4 bg-red-700 text-white text-xl font-bold rounded animate-pulse">
          🚨 CODE RED LOCKDOWN ACTIVE — Follow emergency procedures immediately
        </div>
      )}

      {!lockdown && urgentCount > 0 && (
        <div className="p-3 bg-red-600 text-white font-semibold rounded animate-pulse">
          ⚠ {urgentCount} urgent announcement(s) — check PA System
        </div>
      )}

      {latest ? (
        <div className={`p-4 rounded shadow ${ (latest.priority||'').toLowerCase() === 'urgent' ? "bg-red-100 border-l-4 border-red-600" : "bg-white border-l-4 border-blue-600" }`}>
          <div className="flex items-center justify-between">
            <div className="font-bold">{(latest.priority||'').toLowerCase() === 'urgent' ? '🚨 URGENT ANNOUNCEMENT' : '📢 Latest Announcement'}</div>
            <div className="text-sm text-gray-600">{latest.time || latest.date}</div>
          </div>
          <div className="mt-2 text-sm text-gray-800">{latest.text || latest.message}</div>
        </div>
      ) : (
        <div className="p-4 rounded shadow bg-white border-l-4 border-blue-600">
          <div className="font-semibold">No announcements yet</div>
          <div className="text-sm text-gray-600 mt-1">Create one from the PA System</div>
        </div>
      )}

      <div className="grid grid-cols-3 gap-6">
        <div className="glass-card">
          <div className="text-sm text-gray-500">Total Students</div>
          <div className="text-3xl font-bold mt-2">{totalStudents}</div>
        </div>

        <div className="glass-card">
          <div className="text-sm text-gray-500">Behaviour Events</div>
          <div className="text-3xl font-bold mt-2">{totalBehaviourEvents}</div>
        </div>

        <div className="glass-card">
          <div className="text-sm text-gray-500">Detentions</div>
          <div className="text-3xl font-bold mt-2 text-red-600">{totalDetentions}</div>
        </div>
      </div>
    </div>
  );
}
