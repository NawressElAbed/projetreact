import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import './TablePatient.css'

function createData(jour, temps, docteur, etage) {
    return { jour, temps, docteur, etage };
}

const rows = [
  createData("Lundi", "12h", "Dr Ahmed Khalki", "2éme étage"),
  createData("Mardi", "9h", "Dr Mohamed Hmissi", "1er étage"),
  createData("Mercredi", "10h:30min", "Dr Amira Selmi", "2éme étage"),
  createData("Jeudi", "11h", "Dr Yosra Bouaisida", "3éme étage"),
  createData("Vendredi", "14h:45min", "Dr Amira Selmi", "2éme étage"),
  createData("Samedi", "10h:15min", "Dr Ahmed Khalki", "2éme étage"),
];

export default function BasicTable() {
  return (
    <div className="Table">
        <h3>Liste des rendez-vous</h3>
        <TableContainer 
            component={Paper}
            style={{boxShadow: '0px 13px 20px 0px #80808029'}}
        >
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
                <TableHead>
                    <TableRow>
                        <TableCell align="left">Jour</TableCell>
                        <TableCell align="left">Heure</TableCell>
                        <TableCell align="left">Docteur</TableCell>
                        <TableCell align="left">Etage</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {rows.map((row) => (
                        <TableRow
                            key={row.jour}
                            sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                        >
                            <TableCell component="th" scope="row">
                                {row.jour}
                            </TableCell>
                            <TableCell align="left">{row.temps}</TableCell>
                            <TableCell align="left">{row.docteur}</TableCell>
                            <TableCell align="left">{row.etage}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    </div>
  );
}