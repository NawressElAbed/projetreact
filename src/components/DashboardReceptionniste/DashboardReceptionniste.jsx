import React from 'react'
import './DashboardReceptionniste.css'
import TableReceptionniste from './TableReceptionniste/TableReceptionniste';
import CardsReceptionniste from './CardsReceptionniste/CardsReceptionniste';

const DashboardReceptionniste = () => {
  return (
    <div className="MainDash">
        <h1>Dashboard Receptionniste</h1>
        <CardsReceptionniste/>
        <TableReceptionniste/>
    </div>
  )
}

export default DashboardReceptionniste