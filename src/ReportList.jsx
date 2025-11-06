// src/ReportList.jsx
import React from 'react';

function ReportList({ reportsByGroup, selectedJobId, onJobSelect }) {
  return (
    <div className="report-list-panel">
      <h2>Relatórios Disponíveis</h2>

      {Object.keys(reportsByGroup).map(groupName => (
        <div key={groupName} className="session">
          <h3>▼ {groupName}</h3>
          {reportsByGroup[groupName].map(report => (
            <button
              key={report.job_id}
              className={`job-button ${report.job_id === selectedJobId ? 'active' : ''}`}
              onClick={() => onJobSelect(report.job_id)}
            >
              {report.name}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}

export default ReportList;