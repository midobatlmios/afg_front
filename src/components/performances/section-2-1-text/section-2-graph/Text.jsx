import React from 'react';

import './Text.scoped.scss';
import { bool, object } from 'prop-types';
import { useNavigate } from 'react-router-dom';

TextSection.propTypes = {
  isDesktop: bool,
  contentData: object
};

export function TextSection({ contentData }) {
  const navigate = useNavigate();
  const onClickNosFonds = () => navigate('/nos-fonds');
  return (
    <>
      <div
        style={{
          backgroundImage: `url(${process.env.REACT_APP_API_URI}/uploads/ANIMATION_Home_Page_2eabd0fc6e.gif)`,
          backgroundSize: 'cover',
          padding: 0,
          margin: 0
        }}
        className="section-texte">
        <div className="section-texte-container">
          <div className="titre-doree">{contentData?.gestionTypes?.titre1}</div>
          <div className="text-blanc">{contentData?.gestionTypes?.paragraphe11}</div>
          <div className="text-gris">{contentData?.gestionTypes?.paragraphe12}</div>
          <div className="text-gris">{contentData?.gestionTypes?.paragraphe13}</div>
          <div onClick={onClickNosFonds} className="en-savoir">
            En savoir plus
          </div>
          <div className="titre-doree">{contentData?.gestionTypes?.titre2}</div>
          <div className="text-blanc">{contentData?.gestionTypes?.paragraphe21}</div>
          <div onClick={onClickNosFonds} className="en-savoir">
            En savoir plus
          </div>
          <div className="titre-doree">{contentData?.gestionTypes?.titre3}</div>
          <div className="text-blanc">{contentData?.gestionTypes?.paragraphe31}</div>
          <div onClick={onClickNosFonds} className="en-savoir">
            En savoir plus
          </div>
        </div>
      </div>
    </>
  );
}
