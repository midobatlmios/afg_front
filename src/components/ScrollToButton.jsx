// ScrollToButton.jsx

import React from 'react';

import { array, string } from 'prop-types';

import { scrollTo } from '../utils';

ScrollToButton.propTypes = {
  toId: string,
  toRef: array,
  duration: string,
  children: array
};

export function ScrollToButton({ toId, toRef, duration, children }) {
  const handleClick = () => scrollTo({ id: toId, ref: toRef, duration });

  return (
    <button type="button" onClick={handleClick}>
      {children}
    </button>
  );
}
