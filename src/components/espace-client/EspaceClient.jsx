import React, { useEffect, useState } from 'react';

import './EspaceClient.scoped.scss';
import { bool } from 'prop-types';
import { getDocsEspaceClientContent } from '../../api/api';
import { PdfItem } from './PdfItem';
import { MenusEspaceClient } from './MenusEspaceClient';

EspaceClient.propTypes = {
  isDesktop: bool
};
export function EspaceClient({ isDesktop }) {
 
  document.body.classList.remove('hidden-scrollbar-y');
  const [hasPdfsBeenFetched, setHasPdfsBeenFetched] = useState(false);
  const [contentData, setContentData] = useState(null);
  const [buttonSelected, setButtonSelected] = useState(0);
  useEffect(() => {
    if (!hasPdfsBeenFetched) {
      getDocsEspaceClientContent().then((data) => {
        setContentData(data);
        setHasPdfsBeenFetched(true);
      });
    }
  }, [contentData]);
  const listMenus = ['Relevé de portefeuille', 'Historique des opérations', 'VL & Performances'];
  let pdfs;
  if (buttonSelected === 0) {
    pdfs = contentData?.relevePortefeuille;
  } else if (buttonSelected === 1) {
    pdfs = contentData?.historiqueOperation;
  } else if (buttonSelected === 2) {
    pdfs = contentData?.vlPerformances;
  }
  return (
    <>
      <div className="espace-client-page">
        <div className="espace-client-titre-principal">
          <div className="espace-client-titre-principal-text">Espace privé</div>
        </div>

        <div className="section2-container">
          {isDesktop && (
            <div className="side-bar-left">
              <div className="menu-container">
                <div
                  style={{
                    marginLeft: buttonSelected === 0 ? '10px' : 'unset',
                    transitionDuration: '0.5s'
                  }}
                  className="icon-titre-container">
                  <div className="vl-icon-img-container">
                    <img
                      className="vl-icon-img"
                      src={`${process.env.REACT_APP_API_URI}${
                        buttonSelected === 0
                          ? '/uploads/Chart_icon_73e2dddc20.svg'
                          : '/uploads/nav_money_7247810ed2.svg'
                      }`}
                      alt="logo-blanc"
                    />
                  </div>
                  <div
                    onClick={() => setButtonSelected(0)}
                    style={{
                      color: buttonSelected === 0 ? '#C1A367' : '#282E49',
                      transitionDuration: '0.5s'
                    }}
                    className="menu-button-el">
                    Relevé de portefeuille
                  </div>
                </div>
                <div className="divider-menu-ec" />

                <div
                  style={{
                    marginLeft: buttonSelected === 1 ? '10px' : 'unset',
                    transitionDuration: '0.5s'
                  }}
                  className="icon-titre-container">
                  <div className="vl-icon-img-container">
                    <img
                      className="vl-icon-img"
                      src={`${process.env.REACT_APP_API_URI}${
                        buttonSelected === 1
                          ? '/uploads/hitorique_activated_b52dfd8502.svg'
                          : '/uploads/time_icon_c1eede257d.svg'
                      }`}
                      alt="logo-blanc"
                    />
                  </div>
                  <div
                    onClick={() => setButtonSelected(1)}
                    style={{
                      color: buttonSelected === 1 ? '#C1A367' : '#282E49',
                      transitionDuration: '0.5s'
                    }}
                    className="menu-button-el">
                    Historique des opérations
                  </div>
                </div>
                <div className="divider-menu-ec" />
                <div
                  style={{
                    marginLeft: buttonSelected === 2 ? '10px' : 'unset',
                    transitionDuration: '0.5s'
                  }}
                  className="icon-titre-container">
                  <div className="vl-icon-img-container">
                    <img
                      className="vl-icon-img"
                      src={`${process.env.REACT_APP_API_URI}${
                        buttonSelected === 2
                          ? '/uploads/Vl_performance_activated_617fdb9c77.svg'
                          : '/uploads/releve_activated_78e53693cf.svg'
                      }`}
                      alt="logo-blanc"
                    />
                  </div>
                  <div
                    onClick={() => setButtonSelected(2)}
                    style={{
                      color: buttonSelected === 2 ? '#C1A367' : '#282E49',
                      transitionDuration: '0.5s'
                    }}
                    className="menu-button-el">
                    VL & Performances
                  </div>
                </div>
              </div>
            </div>
          )}
          <div className="espace-client-docs-background">
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {isDesktop ? (
                <div className="title-pdfs">{listMenus[buttonSelected]}</div>
              ) : (
                <MenusEspaceClient setButtonSelected={setButtonSelected} />
              )}
              <div className="ec-docs-pdf">
                {pdfs
                  ?.sort((doca, docb) => {
                    if (buttonSelected === 1) {
                      return -Number(docb.alternativeText) + Number(doca.alternativeText);
                    } else {
                      const strDatea = doca.name.slice(-12, -4);
                      const tablea = strDatea.split('-');
                      const datea = new Date(2000 + Number(tablea[2]), tablea[1], tablea[0]);

                      const strDateb = docb.name.slice(-12, -4);
                      const tableb = strDateb.split('-');
                      const dateb = new Date(2000 + Number(tableb[2]), tableb[1], tableb[0]);
                      return dateb - datea;
                    }
                  })
                  ?.map((doc, index) => (
                    <PdfItem
                      isDesktop={isDesktop}
                      title="pdf"
                      url={doc.url}
                      subTitle={doc?.name?.split('/')[2] ? doc.name.split('/')[2] : doc.name}
                      key={index}
                    />
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
