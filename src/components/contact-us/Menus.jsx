import * as React from 'react';

import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { Menu } from '@mui/material';
import Divider from '@mui/material/Divider';
import MenuItem from '@mui/material/MenuItem';

import './Menus.scoped.scss';
import { bool, func, string } from 'prop-types';

Menus.propTypes = {
  setType: func,
  type: string,
  isDesktop: bool
};

const typesContact = ['Demande d’information', 'Réclamation', 'Autre'];

export function Menus({ setType, type, isDesktop }) {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const pickType = (typeEl) => {
    setType(typeEl);
    handleClose();
  };

  return (
    <div>
      <div className="button-type-content">
        <button
          aria-controls={open ? 'demo-customized-menu' : undefined}
          aria-expanded={open ? 'true' : undefined}
          onClick={handleClick}
          type="button"
          className="button-type">
          <div className="button-type-label">{type}</div>
          <div className="icon-menu">
            <KeyboardArrowDownIcon fontSize="large" />
          </div>
        </button>
      </div>

      <Menu
        id="demo-customized-menu"
        MenuListProps={{
          'aria-labelledby': 'demo-customized-button'
        }}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        PaperProps={{
          sx: {
            width: '56.71875vw',
            maxWidth: '350px'
          }
        }}>
        {typesContact?.map((item, index) => [
          <MenuItem
            key={index}
            sx={{
              fontSize: isDesktop ? '20px' : '14px',
              fontFamily: 'Montserrat'
            }}
            onClick={() => pickType(item)}
            disableRipple>
            {item}
          </MenuItem>,
          index !== typesContact.length - 1 && (
            <Divider sx={{ my: 3, width: isDesktop ? '22%' : '100px', marginLeft: '4%' }} />
          )
        ])}
      </Menu>
    </div>
  );
}
