import React, { useState } from 'react'
import Logo from '../../assets/modele-conception-logo-soins-sante-domicile.png'
import '../Sidebar/Sidebar.css'
import {UilSignOutAlt} from '@iconscout/react-unicons'
import { SidebarData } from '../../Data/Data'

const Sidebar = ({ navigate }) => {

    const [selected, setSelected] = useState(0)

    const handleItemClick = (index, heading) => {
        setSelected(index)
        if (heading === "Gestion du clinique") {
            navigate('/formulaireclinique')
        } else if (heading === "Configuration des services") {
            navigate('/specialite')
        } else if (heading === "Gestion de staff") {
            navigate('/infopersonnelle')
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
        {SidebarData.map((item, index)=>{
            return(
                <div 
                    className={selected===index?'menuItem active': 'menuItem'} 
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

export default Sidebar