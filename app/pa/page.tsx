"use client";

import { useEffect, useState } from "react";
import { eventBus } from "../lib/eventBus";

export default function PApage() {
  const [message, setMessage] = useState("");
  const [priority, setPriority] = useState("normal");
  const [log, setLog] = useState<any[]>([]);
  const [lockdown, setLockdown] = useState(false);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("pa_log") || "[]");
    setLog(saved);
    setLockdown(JSON.parse(localStorage.getItem("pa_lockdown") || "false"));
    const onStorage = () => {
      setLog(JSON.parse(localStorage.getItem("pa_log") || "[]"));
      setLockdown(JSON.parse(localStorage.getItem("pa_lockdown") || "false"));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const saveLog = (updated: any[], lock = lockdown) => {
    localStorage.setItem("pa_log", JSON.stringify(updated));
    localStorage.setItem("pa_lockdown", JSON.stringify(lock));
    setLog(updated);
    setLockdown(lock);
    eventBus.emit("pa:posted", updated[0] || null);
  };

  const sendAnnouncement = () => {
    if (!message) return;
    const entry = {
      id: Date.now().toString(),
      title: priority === "urgent" ? "Urgent" : "Announcement",
      message,
      priority,
      time: new Date().toLocaleString()
    };
    const updated = [entry, ...log];
    saveLog(updated, lockdown);
    setMessage("");
  };

  const triggerLockdown = () => {
    const entry = {
      id: Date.now().toString(),
      title: "Code Red Lockdown",
      message: "Attention. The school is now entering a Code Red Lockdown. This is an emergency procedure. Please move immediately to the nearest safe location, stay quiet, lock doors where possible, and await further instructions.",
      priority: "urgent",
      time: new Date().toLocaleString()
    };
    const updated = [entry, ...log];
    saveLog(updated, true);
    eventBus.emit("pa:lockdown", entry);
    try {
      const s = new Audio("/sounds/lockdown-siren.mp3");
      s.play();
    } catch (e) { /* ignore */ }
  };

  const clearLockdown = () => {
    saveLog(log, false);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">PA System</h1>

      {lockdown && (
        <div className="p-3 bg-red-700 text-white rounded font-semibold animate-pulse">🚨 CODE RED LOCKDOWN ACTIVE</div>
      )}

      <div className="bg-white rounded shadow p-4 space-y-3">
        <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Write announcement..." className="w-full border rounded p-2 h-28" />
        <div className="flex gap-2 items-center">
          <select className="border p-2 rounded" value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="urgent">Urgent</option>
            <option value="normal">Normal</option>
            <option value="low">Low</option>
          </select>
          <button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={sendAnnouncement}>Send</button>
          <button className="px-4 py-2 bg-red-600 text-white rounded" onClick={triggerLockdown}>Trigger Lockdown</button>
          {lockdown && <button className="px-4 py-2 bg-gray-200 rounded" onClick={clearLockdown}>Clear Lockdown</button>}
        </div>
      </div>

      <div className="bg-white rounded shadow p-4">
        <h2 className="font-semibold mb-3">PA Log</h2>
        <div className="space-y-2 max-h-72 overflow-y-auto">
          {log.map((l) => (
            <div key={l.id} className={`p-3 rounded ${ (l.priority||'').toLowerCase() === 'urgent' ? "bg-red-50 border-l-4 border-red-600" : "bg-white border-l-4 border-blue-600" }`}>
              <div className="flex justify-between items-start">
                <div className="font-semibold">{l.title}</div>
                <div className="text-xs text-gray-500">{l.time}</div>
              </div>
              <div className="text-sm mt-2">{l.message}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
