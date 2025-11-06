// src/Sidebar.jsx
import React from 'react';

// Este componente agora SÓ mostra os filtros.
function Sidebar() {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>Central de Relatórios</h2>
        <span className="user-info">[Usuário Logado: D.C.]</span>
      </div>

      <div className="filters">
        <label>Filtros:</label>
        <select>
          <option>Tag: data_team</option>
        </select>
        <label>Filtros:</label>
        <select>
          <option>Área de Negócio: ...</option>
        </select>
      </div>
    </div>
  );
}

export default Sidebar;