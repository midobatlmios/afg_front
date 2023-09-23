import { object } from 'prop-types';
import React from 'react';

import './PerformancesAfg.scoped.scss';

PerformancesAfg.propTypes = {
  contentData: object
};

export function PerformancesAfg({ contentData }) {
  return (
    <>
      <div className="section-5-performances-afg">
        <div className="section-performances-afg-container-background">
          <div className="section-performances-afg-container">
            <div className="section-titre-performances-afg">
              {contentData?.performances?.titrePrincipal}
            </div>
            <div className="performances-afg-titre-divider" />
            <div className="performances-afg-sous-titre">
              {contentData?.performances?.sousTitre}
            </div>
            <div className="table-vue-globale">
              <div className="titres-group">
                <div className="row-text-empty" />
                <div className="titre-row-empty" />
                <div className="titre-row-fonds">{contentData?.performances?.tableaux[2][0]}</div>
              </div>
              <div className="performances-brut-group">
                <div className="row-text-brute">{contentData?.performances?.tableaux[0][0]}</div>
                <div className="head-grey-container-1">
                  <div className="head-el-grey">{contentData?.performances?.tableaux[1][0]}</div>
                  <div className="head-el-grey">{contentData?.performances?.tableaux[1][1]}</div>
                  <div className="head-el-grey">{contentData?.performances?.tableaux[1][2]}</div>
                  <div className="head-el-grey">{contentData?.performances?.tableaux[1][3]}</div>
                </div>
                <div className="head-grey-container">
                  <div className="head-el">{contentData?.performances?.tableaux[2][1]}</div>
                  <div className="head-el">{contentData?.performances?.tableaux[2][2]}</div>
                  <div className="head-el">{contentData?.performances?.tableaux[2][3]}</div>
                  <div className="head-el">{contentData?.performances?.tableaux[2][4]}</div>
                </div>
              </div>
              <div className="performances-annulaisees-group">
                <div className="row-text-annualisee">
                  {contentData?.performances?.tableaux[0][1]}
                </div>
                <div className="head-grey-container-1">
                  <div className="head-el-blue">{contentData?.performances?.tableaux[1][4]}</div>
                  <div className="head-el-blue">{contentData?.performances?.tableaux[1][5]}</div>
                  <div className="head-el-blue">{contentData?.performances?.tableaux[1][6]}</div>
                  <div className="head-el-blue">{contentData?.performances?.tableaux[1][7]}</div>
                </div>
                <div className="head-grey-container">
                  <div className="head-el">{contentData?.performances?.tableaux[2][5]}</div>
                  <div className="head-el">{contentData?.performances?.tableaux[2][6]}</div>
                  <div className="head-el">{contentData?.performances?.tableaux[2][7]}</div>
                  <div className="head-el">{contentData?.performances?.tableaux[2][8]}</div>
                </div>
              </div>
            </div>
            <div style={{ textAlign: 'left', marginBottom: '52px', color: 'grey' }}>
              *Les performances passées ne préjugent pas des performances futures
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
