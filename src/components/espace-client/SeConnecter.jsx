import React, { useState } from 'react';

import { Button } from '@mui/material';

import { TextFieldUI } from '../common/ui-components/TextFieldUI';
import ErrorIcon from '@mui/icons-material/Error';

import './SeConnecter.scoped.scss';
import { bool, func } from 'prop-types';
import { useNavigate } from 'react-router-dom';

SeConnecter.propTypes = {
  isDesktop: bool,
  setIsConnected: func,
  onLogin: func,
  handleLogout: func,
  showWrongPassword: bool,
  showUserBlocked: bool
};

export function SeConnecter({ isDesktop, onLogin, showWrongPassword, showUserBlocked }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();


  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await onLogin(email, password);
    if (success) {
      const previousLocation = JSON.parse(sessionStorage.getItem('previousLocation'));
      if (previousLocation?.pathname === '/nos-publications') {
        navigate(previousLocation.pathname);
        sessionStorage.removeItem('previousLocation');
      } else {
        navigate('/espace-client');
      }
    }
  };
  return (
    <>
      <div
        style={{
          backgroundImage:
            window.open &&
            `url(${process.env.REACT_APP_API_URI}/uploads/animation_menu_act_8be8697677.gif)`,
          backgroundColor: 'white',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover'
        }}
        className="section-se-connecter">
        <div className="sc-section-se-connecter-container">
          <div className="section-nous-contacter-container-bis">
            <div className="nous-contacter-title">Connectez vous</div>
            <div
              style={{ marginTop: isDesktop ? '2.962962962962963vh' : 'unset' }}
              className="divider-nous-contacter"
            />
            <div className="sc-field-nous-contacter">
              <TextFieldUI
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                label="ADRESSE E-MAIL"
              />
            </div>
            <div className="sc-field-nous-contacter">
              <TextFieldUI
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                label="MOT DE PASSE"
              />
            </div>
            <div className="sc-field-nous-contacter-envoyer">
              <Button
                onClick={handleSubmit}
                disableElevation
                sx={{
                  background: '#282E49',
                  ':hover': {
                    bgcolor: '#c1a367'
                  },
                  width: isDesktop ? '268px' : '200px',
                  height: isDesktop ? '62px' : '31px'
                }}
                variant="contained">
                Se connecter
              </Button>
            </div>
            {!showUserBlocked && showWrongPassword && (
              <div
                style={{
                  textAlign: 'left',
                  maxWidth: '500px',
                  display: 'flex',
                  backgroundColor: '#ffcece',
                  borderRadius: '5px',
                  padding: '10px 0',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '15px 0',
                  lineHeight: '25px',
                  fontFamily: 'Montserrat'
                }}>
                <ErrorIcon style={{ color: 'red', margin: '15px' }} />
                <div style={{ marginRight: '15px' }}>
                  Il semblerait que ce ne soient pas vos coordonnées. Veuillez réessayer. Vous avez
                  droit à 5 tentatives maximum.
                </div>
              </div>
            )}
            {showUserBlocked && (
              <div
                style={{
                  textAlign: 'left',
                  maxWidth: '500px',
                  display: 'flex',
                  backgroundColor: '#ffcece',
                  borderRadius: '5px',
                  padding: '10px 0',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '15px 0',
                  lineHeight: '25px',
                  fontFamily: 'Montserrat'
                }}>
                <ErrorIcon style={{ color: 'red', margin: '15px' }} />
                <div style={{ marginRight: '15px' }}>
                  Nous regrettons de vous informer que votre compte a atteint le nombre maximum de
                  tentatives de connexion autorisées et qu&apos;il est actuellement bloqué. Pour
                  résoudre cette situation, nous vous recommandons vivement de contacter
                  l&apos;administrateur du site.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}