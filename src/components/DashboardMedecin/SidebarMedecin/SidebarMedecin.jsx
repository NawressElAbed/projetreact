import React, { useState } from 'react'
import Logo from '../../../assets/modele-conception-logo-soins-sante-domicile.png'
import './SidebarMedecin.css'
import {UilSignOutAlt} from '@iconscout/react-unicons'
import { SidebarDataMedecin } from '../../../Data/Data'

const SidebarMedecin = () => {

    const [selected, setSelected] = useState(0)

    const handleItemClick = (index, heading) => {
        setSelected(index)
        if (heading === "Gestion d'agenda") {
            window.location.href = '/agenda'
        } else if (heading === "Gestion des dossiers médicaux") {
            window.location.href = '/identitepatient'
        } else if (heading === "Gestion des ordonnaces") {
            window.location.href = '/enteteordonnance'
        }
    }
  return (
    <div className="Sidebar">
        {/* logo */}
    <div className="logo">
        <img src={Logo} alt="Logo de l'hôpital" />
        <span>
        Ho<span>s</span>pital
        </span>
    </div>

    {/* menu */ }

    <div className="menu">
        {SidebarDataMedecin.map((item, index)=>{
            return(
                <div className={selected===index?'menuItem active': 'menuItem'} 
                key={index} 
                onClick={()=>handleItemClick(index, item.heading)}
                >
                    <item.icon/>
                    <span>
                        {item.heading}
                    </span>
                    </div>
            )
        })}

        <div className="menuItem">
            <UilSignOutAlt/>
        </div>
    </div>
    </div>

  )
}

export default SidebarMedecin