// src/Scheduler.jsx
import React, { useState } from 'react'; // Importamos o 'useState'

// Este formulário agora tem "estado"
function Scheduler({ jobName, onBack }) {
  
  // --- A MÁGICA ESTÁ AQUI ---
  // Usamos 'useState' para guardar os valores do formulário
  const [isAtivo, setIsAtivo] = useState(true);
  const [frequencia, setFrequencia] = useState('Diario'); // Opções: 'Diario', 'Semanal', 'Mensal'
  const [hora, setHora] = useState('10');
  const [minuto, setMinuto] = useState('00');
  const [timezone, setTimezone] = useState('Horario de Manaus');
  // -------------------------

  // Função para o botão "Salvar"
  const handleSave = () => {
    // Por enquanto, vamos só mostrar os dados no console
    const scheduleData = {
      jobName: jobName,
      ativo: isAtivo,
      frequencia: frequencia,
      hora: hora,
      minuto: minuto,
      fusoHorario: timezone,
    };

    console.log("--- SALVANDO AGENDAMENTO ---", scheduleData);
    alert("Agendamento 'salvo' no console! (Aperte F12 para ver)");
  };


  return (
    <div className="scheduler-panel">
      <button onClick={onBack} className="back-button">
        &larr; Voltar para Agendamentos
      </button>

      <h2>Agendamento para:</h2>
      <h3>{jobName}</h3>

      <div className="form-group">
        <label>Ativo:</label>
        {/*
          Conectamos o checkbox ao nosso "estado"
          'checked' usa o valor, 'onChange' atualiza o valor
        */}
        <input 
          type="checkbox" 
          id="ativo" 
          className="toggle-switch"
          checked={isAtivo}
          onChange={(e) => setIsAtivo(e.target.checked)}
        />
        <label htmlFor="ativo" className="toggle-label"></label>
      </div>

      <div className="form-group">
        <label>Tipo:</label>
        <div className="radio-group">
          <input type="radio" id="avancado" name="tipo" value="Avancado" defaultChecked />
          <label htmlFor="avancado">Avançado</label>
        </div>
      </div>

      <div className="form-group">
        <label>Frequência:</label>
        <div className="button-group">
          {/*
            A classe 'active' agora é dinâmica, baseada no "estado"
            'onClick' atualiza o "estado"
          */}
          <button 
            className={`freq-button ${frequencia === 'Diario' ? 'active' : ''}`}
            onClick={() => setFrequencia('Diario')}
          >
            Diário
          </button>
          <button 
            className={`freq-button ${frequencia === 'Semanal' ? 'active' : ''}`}
            onClick={() => setFrequencia('Semanal')}
          >
            Semanal
          </button>
          <button 
            className={`freq-button ${frequencia === 'Mensal' ? 'active' : ''}`}
            onClick={() => setFrequencia('Mensal')}
          >
            Mensal
          </button>
        </div>
      </div>

      <div className="form-group">
        <label>Executar às:</label>
        <div className="time-group">
          {/* Conectamos os inputs ao nosso "estado" */}
          <input 
            type="text" 
            className="time-input" 
            value={hora}
            onChange={(e) => setHora(e.target.value)}
          />
          <span>:</span>
          <input 
            type="text" 
            className="time-input" 
            value={minuto}
            onChange={(e) => setMinuto(e.target.value)}
          />
          <select 
            className="timezone-select"
            value={timezone}
            onChange={(e) => setTimezone(e.target.value)}
          >
            <option>Horário de Manaus</option>
            <option>Horário de Brasília</option>
          </select>
        </div>
      </div>

      {/* Conectamos o botão Salvar à nossa função 'handleSave' */}
      <button className="save-button" onClick={handleSave}>
        Salvar Agendamento
      </button>

      <span className="future-preview">(Futuro: "pré-visualização")</span>
    </div>
  );
}

export default Scheduler;