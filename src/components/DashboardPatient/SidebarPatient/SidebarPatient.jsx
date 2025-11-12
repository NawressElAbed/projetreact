import React, { useState } from 'react'
import Logo from '../../../assets/modele-conception-logo-soins-sante-domicile.png'
import './SidebarPatient.css'
import {UilSignOutAlt} from '@iconscout/react-unicons'
import { SidebarDataPatient } from '../../../Data/Data'

const SidebarPatient = () => {

    const [selected, setSelected] = useState(0)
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
        {SidebarDataPatient.map((item, index)=>{
            return(
                <div className={selected===index?'menuItem active': 'menuItem'} key={index} onClick={()=>setSelected(index)}>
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

export default SidebarPatient