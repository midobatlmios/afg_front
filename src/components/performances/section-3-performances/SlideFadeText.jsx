import React, { useRef } from 'react';

import { bool, func, string } from 'prop-types';
import { Transition } from 'react-transition-group';

const duration = 200;
const translateWidth = 100;

const defaultStyle = {
  transition: `all ${duration}ms ease-in-out`,
  opacity: 0
};

SlideFadeText.propTypes = {
  text: string,
  inProp: bool,
  setInProp: func,
  direction: string,
  fade: bool
};

export function SlideFadeText({ inProp, setInProp, text, direction, fade }) {
  let transformEntering;
  let transformExiting;
  let transforExited;
  if (!fade) {
    transformEntering =
      direction === 'right'
        ? `translate(-${translateWidth}vw, 0vh)`
        : `translate(${translateWidth}vw, 0vh)`;
    transformExiting =
      direction === 'right'
        ? `translate(${translateWidth}vw, 0vh)`
        : `translate(-${translateWidth}vw, 0vh)`;
    transforExited =
      direction === 'right'
        ? `translate(${translateWidth}vw, 0vh)`
        : `translate(${translateWidth}vw, 0vh)`;
  }
  const transitionStyles = {
    entered: { opacity: 1 },
    entering: { opacity: 1, transform: transformEntering },
    exiting: {
      opacity: 0,
      transform: transformExiting,
      transitionDuration: '0.2s'
    },
    exited: { opacity: 0, transform: transforExited }
  };

  const nodeRef = useRef(null);
  const setInPropAndLog = (boolean) => {
    setInProp(boolean);
  };
  return (
    <>
      <Transition
        onExited={() => setInPropAndLog(true)}
        nodeRef={nodeRef}
        in={inProp}
        timeout={duration}>
        {(state) => (
          <div
            ref={nodeRef}
            style={{
              ...defaultStyle,
              ...transitionStyles[state]
            }}>
            {text}
          </div>
        )}
      </Transition>
    </>
  );
}
