import React, { useState } from 'react';

import { Button } from '@mui/material';

import { TextFieldUI } from '../common/ui-components/TextFieldUI';

import './ChangePassword.scoped.scss';
import { bool, func } from 'prop-types';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import ErrorIcon from '@mui/icons-material/Error';

ChangePassword.propTypes = {
  isDesktop: bool,
  setIsConnected: func,
  onLogin: func,
  handleLogout: func
};

function validatePassword(password) {
  const passwordRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*]).{10,}$/;
  return passwordRegex.test(password);
}

export function ChangePassword({ isDesktop, onLogin }) {
  const { email } = useParams();
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const currentPassword = location?.state?.currentPassword;
  const token = location?.state?.jwt;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await axios.post(
      process.env.REACT_APP_API_URI + '/api/auth/change-password',
      {
        currentPassword: currentPassword,
        password: password,
        passwordConfirmation: passwordConfirmation
      },
      {
        headers: {
          Authorization: 'Bearer ' + token
        }
      }
    );
    if (success) {
      const successLogin = await onLogin(email, password);
      if (successLogin) {
        const previousLocation = JSON.parse(sessionStorage.getItem('previousLocation'));
        if (previousLocation) {
          navigate(previousLocation.pathname);
          sessionStorage.removeItem('previousLocation');
        } else {
          navigate('/');
        }
      }
    }
  };
  return (
    <>
      <div className="section-se-connecter">
        <div className="section-se-connecter-container">
          <div className="section-nous-contacter-container-bis">
            <div className="nous-contacter-title">Changez votre mot de passe</div>
            <div
              style={{ marginTop: isDesktop ? '2.962962962962963vh' : 'unset' }}
              className="divider-nous-contacter"
            />
            <div className="field-nous-contacter">
              <TextFieldUI value={email} label="ADRESSE E-MAIL" disabled />
            </div>
            <div className="field-nous-contacter">
              <TextFieldUI
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                label="MOT DE PASSE"
              />
            </div>
            <div className="field-nous-contacter">
              <TextFieldUI
                type="password"
                value={passwordConfirmation}
                onChange={(e) => setPasswordConfirmation(e.target.value)}
                label="CONFIRMATION DE MOT DE PASSE"
              />
            </div>
            <div className="field-nous-contacter-envoyer">
              <Button
                disabled={password !== passwordConfirmation || !validatePassword(password)}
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
                Envoyer
              </Button>
              {password !== passwordConfirmation && (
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
                  <div style={{ marginRight: '15px' }}>Les mots de passe ne correspondent pas.</div>
                </div>
              )}
              {!validatePassword(password) && (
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
                    Le mot de passe doit comporter au moins 10 caractères, dont au moins une lettre
                    majuscule, une lettre minuscule, un caractère spécial et un chiffre.
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
