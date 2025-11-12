import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import './Table.css'

function createData(nom, id, statut) {
    return { nom, id, statut };
}

const rows = [
  createData("Médicaux Généraux et Diagnostic", 1, "En cours"),
  createData("Médicaux Spécialisés", 2, "N'est pas encore commencé"),
  createData("Soins et Récupération", 3, "Terminé"),
  createData("Soutien et Administratifs", 4, "En cours"),
  createData("Annexes et Confort", 5, "Terminé"),
];

const makeStyles = (status) => {
    if (status === 'En cours') {
        return {
            background: 'rgb(145 254 159 /47%)',
            color: 'gray'
        }
    } else if (status === 'N\'est pas encore commencé') {
        return {
            background: '#ffadad8f',
            color: 'red',
        }
    } else {
        return {
            background: '#59bfff',
            color: 'white',
        }
    }
}

export default function BasicTable() {
  return (
    <div className="Table">
        <h3>Les différents services</h3>
        <TableContainer 
            component={Paper}
            style={{boxShadow: '0px 13px 20px 0px #80808029'}}
        >
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
                <TableHead>
                    <TableRow>
                        <TableCell>Services</TableCell>
                        <TableCell align="left">ID Service</TableCell>
                        <TableCell align="left">Status</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {rows.map((row) => (
                        <TableRow
                            key={row.nom}
                            sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                        >
                            <TableCell component="th" scope="row">
                                {row.nom}
                            </TableCell>
                            <TableCell align="left">{row.id}</TableCell>
                            <TableCell align="left">
                                <span className="status" style={makeStyles(row.statut)}>
                                    {row.statut}
                                </span>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    </div>
  );
}