import React, { useState } from 'react'
import '../../App.css'
import image from '../../assets/health-5010.gif';
const Login = () => {
  return (
    <div className='login flex'>
      <div className="container flex">
        <div className="videoDiv">
          <img src={image} alt="" />
        </div>

        <div className="formDiv flex">
          <div className="headerDiv">
            <h3>Connexion</h3>
          </div>

          <form className='form grid'>
            <div className="inputDiv">
              <label htmlFor="email">Email</label>
              <div className="input flex">
                <input 
                  type="text" 
                  id='email' 
                  placeholder='Entrer votre email'
                />
              </div>
              <label htmlFor="motdepasse">Mot de passe</label>
              <div className="input flex">
                <input 
                  type="text" 
                  id='motdepasse' 
                  placeholder='Entrer votre mot de passe'
                />
              </div>
              <div className="buttonContainer">
                <button type='submit' className='btn'>Se connecter</button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login