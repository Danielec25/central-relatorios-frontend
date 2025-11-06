// src/App.jsx
import React, { useState } from 'react';
import { mockReports } from './mockData';
import Sidebar from './Sidebar';
import ReportList from './ReportList';      // Nosso novo painel central
import Scheduler from './Scheduler';        // O formulário
import TodaySchedule from './TodaySchedule';  // Nosso novo painel direito
import './Layout.css';

function App() {
  const [reportsByGroup] = useState(mockReports);
  
  // 'selectedJobId' agora controla qual formulário mostrar
  const [selectedJobId, setSelectedJobId] = useState(null);

  // Encontra o nome do job selecionado (para o título do formulário)
  const selectedJobName = selectedJobId 
    ? Object.values(reportsByGroup)
        .flat()
        .find(job => job.job_id === selectedJobId)?.name
    : null;

  return (
    <div className="app-container">
      {/* 1. Painel Esquerdo (Filtros) */}
      <Sidebar />

      {/* 2. Painel Central (Lista de Jobs) */}
      <ReportList
        reportsByGroup={reportsByGroup}
        selectedJobId={selectedJobId}
        onJobSelect={setSelectedJobId} // Ao clicar, define o 'selectedJobId'
      />

      {/* 3. Painel Direito (Dinâmico) */}
      <div className="right-panel">
        {
          // Se NENHUM job está selecionado, mostre a "Verificação do Dia"
          !selectedJobId ? (
            <TodaySchedule />
          ) : (
          // Se um job ESTÁ selecionado, mostre o "Formulário de Edição"
            <Scheduler 
              key={selectedJobId}
              jobName={selectedJobName}
              onBack={() => setSelectedJobId(null)} // Botão "Voltar"
            />
          )
        }
      </div>
    </div>
  );
}

export default App;