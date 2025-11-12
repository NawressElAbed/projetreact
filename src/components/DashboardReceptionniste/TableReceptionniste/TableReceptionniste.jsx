import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import './TableReceptionniste.css'

function createData(jour, temps) {
    return { jour, temps };
}

const rows = [
  createData("Lundi", "De 8h à 17h"),
  createData("Mardi", "De 8h à 17h"),
  createData("Mercredi", "De 8h à 17h"),
  createData("Jeudi", "De 8h à 17h"),
  createData("Vendredi", "De 8h à 17h"),
  createData("Samedi", "De 8h à 13h"),
];

export default function BasicTable() {
  return (
    <div className="Table">
        <h3>Horaire du travail</h3>
        <TableContainer 
            component={Paper}
            style={{boxShadow: '0px 13px 20px 0px #80808029'}}
        >
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
                <TableHead>
                    <TableRow>
                        <TableCell align="left">Jour</TableCell>
                        <TableCell align="left">Heure</TableCell>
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
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    </div>
  );
}