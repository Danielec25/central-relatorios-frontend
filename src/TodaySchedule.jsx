// src/TodaySchedule.jsx
import React from 'react';
import { mockTodayRuns } from './mockTodayRuns'; // Nossos dados falsos

function TodaySchedule() {
  return (
    <div className="today-schedule-panel">
      <h2>Agendamentos do Dia</h2>

      {mockTodayRuns.map(run => (
        <div key={run.id} className="run-item">
          <div className="run-item-header">
            <strong>{run.name}</strong>
            <span className={`status-badge ${run.status.toLowerCase()}`}>
              {run.status}
            </span>
          </div>
          <div className="run-item-details">
            <p>Horário: <strong>{run.time}</strong></p>
            <p>Envia para: <strong>{run.recipients.join(', ')}</strong></p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TodaySchedule;