import React, { useState } from 'react'
import Logo from '../../../assets/modele-conception-logo-soins-sante-domicile.png'
import './SidebarReceptionniste.css'
import {UilSignOutAlt} from '@iconscout/react-unicons'
import { SidebarDataReceptionniste } from '../../../Data/Data'

const SidebarReceptionniste = () => {

    const [selected, setSelected] = useState(0)

    const handleItemClick = (index, heading) => {
        setSelected(index)
        if (heading === "Gestion des patients") {
            window.location.href = '/infosidentite'
        } else if (heading === "Gestion des facturations") {
            window.location.href = '/identification'
    } else if (heading === "Gestion des rendez-vous") {
        window.location.href = '/infosprincipales'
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
        {SidebarDataReceptionniste.map((item, index)=>{
            return(
                <div className={selected===index?'menuItem active': 'menuItem'} 
                key={index}
                onClick={()=>handleItemClick(index, item.heading)}>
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

export default SidebarReceptionniste