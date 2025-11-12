import React from 'react'
import './DashboardMedecin.css'
import CardsMedecin from './CardsMedecin/CardsMedecin';
import TableMedecin from './TableMedecin/TableMedecin';

const DashboardMedecin = () => {
  return (
    <div className="MainDash">
        <h1>Dashboard Medecin</h1>
        <CardsMedecin/>
        <TableMedecin/>
    </div>
  )
}

export default DashboardMedecin