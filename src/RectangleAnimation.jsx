import { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

export function Rectangle() {
  const [isMoving, setIsMoving] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMoving(true);
    setTimeout(() => setIsMoving(false), 3000);
    setTimeout(() => setIsMoving(true), 3010);
  }, [location]);

  return (
    <div>
      <Outlet />
      <div
        className="rectangle"
        style={{
          transform: isMoving ? 'translateY(-120vw)' : 'translateY(0)',
          position: 'absolute',
          height: '100vh',
          width: '200vw',
          transitionDuration: '3s',
          backgroundColor: '#282e49'
        }}></div>
    </div>
  );
}
