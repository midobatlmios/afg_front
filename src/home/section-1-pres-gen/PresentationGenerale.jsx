import React from 'react';

import { bool, object } from 'prop-types';

import './PresentationGenerale.scoped.scss';

PresentationGenerale.propTypes = {
  isInViewPresentationGenerale: bool,
  contentData: object,
  isDesktop: bool
};

export function PresentationGenerale({ isInViewPresentationGenerale, contentData, isDesktop }) {
  return (
    <>
      <div className="section-presentation-generale">
        <div className="section-presentation-generale-container">
          <div className="side-presentation-generale-left">
            <div className="left-side-cotnainer">
              <div
                style={{
                  transform: isInViewPresentationGenerale
                    ? 'translate(0vw, 0vh)'
                    : 'translate(-21vw, 0vh)',
                  transitionDuration: '1s'
                }}
                className="title-presentation-generale">
                <div>{contentData.titleL1}</div>
                <div>{contentData.titleL2}</div>
                <div className="presentation-generale-divider" />
              </div>
              {isDesktop && (
                <div
                  style={{
                    transform: isInViewPresentationGenerale
                      ? 'translate(0vw, 0vh)'
                      : 'translate(0vw, 10vh)',
                    transitionDuration: '1s',
                    maxWidth: '45vw',
                    overflow: 'hidden',
                    marginTop: '3vh',
                    maxHeight: '50vh'
                  }}
                  className="presentation-generale-photo-desktop">
                  <div style={{ right: 0 }}>
                    <img
                      src={`${process.env.REACT_APP_API_URI}/uploads/presentation_generale_photo_f8337969c1.png`}
                    />
                  </div>
                </div>
              )}
              {!isDesktop && (
                <div
                  style={{
                    transform: isInViewPresentationGenerale
                      ? 'translate(0vw, 0vh)'
                      : 'translate(0vw, 10vh)',
                    opacity: isInViewPresentationGenerale ? '100%' : '0%',
                    transitionDuration: '1s'
                  }}
                  className="presentation-generale-photo">
                  <img
                    src={`${process.env.REACT_APP_API_URI}/uploads/presentation_generale_photo_f8337969c1.png`}
                  />
                </div>
              )}
            </div>
          </div>

          <div className="side-presentation-generale-right">
            <div
              style={{
                transform: isInViewPresentationGenerale
                  ? 'translate(0vw, 0vh)'
                  : 'translate(0vw, -10vh)',
                transitionDuration: '1s'
              }}>
              <div>
                <div
                  style={{
                    transform: isInViewPresentationGenerale
                      ? 'translate(0vw, 0vh)'
                      : 'translate(0vw, -10vh)',
                    transitionDuration: '1s'
                  }}>
                  <div className="paragraph-gestion-actifs">{contentData.paragraphR1}</div>
                  <div className="paragraph-gestion-actifs">{contentData.paragraphR2}</div>
                </div>
                <hr className="rounded" />
                <div
                  style={{
                    transform: isInViewPresentationGenerale
                      ? 'translate(0vw, 0vh)'
                      : 'translate(20vw, 0)',
                    transitionDuration: '1s'
                  }}>
                  <div className="facteurs-cles">
                    <div>{contentData.titleR21}&nbsp;</div>
                    <div>{contentData.titleR22}</div>
                  </div>
                  {contentData.facteursCles?.map((fl, index) => (
                    <div key={index} className="element-list-facteurs-cles">
                      <div
                        className={
                          'valeur-facteurs-cles' +
                          (index === contentData?.facteursCles?.length - 1 ? ' last-facteur' : '')
                        }>
                        {fl}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
