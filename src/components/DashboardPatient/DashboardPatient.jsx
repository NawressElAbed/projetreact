import React from 'react'
import './DashboardPatient.css'
import CardsPatient from './CardsPatient/CardsPatient';
import TablePatient from './TablePatient/TablePatient';

const DashboardMedecin = () => {
  return (
    <div className="MainDash">
        <h1>Dashboard Patient</h1>
        <CardsPatient/>
        <TablePatient/>
    </div>
  )
}

export default DashboardMedecin