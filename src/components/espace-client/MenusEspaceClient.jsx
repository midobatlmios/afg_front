import * as React from 'react';

import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import { Menu } from '@mui/material';
import Divider from '@mui/material/Divider';
import MenuItem from '@mui/material/MenuItem';

import './MenusEspaceClient.scoped.scss';
import { func } from 'prop-types';

MenusEspaceClient.propTypes = {
  setButtonSelected: func
};

export function MenusEspaceClient({ setButtonSelected }) {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [type, setType] = React.useState('Relevé de portefeuille');
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const pickType = (typeEl, text) => {
    setButtonSelected(typeEl);
    setType(text);
    handleClose();
  };

  return (
    <div style={{ width: '300px', alignSelf: 'center' }}>
      <div className="button-type-content">
        <button
          aria-controls={open ? 'demo-customized-menu' : undefined}
          aria-expanded={open ? 'true' : undefined}
          onClick={handleClick}
          type="button"
          className="ec-button-type">
          <div className="ec-button-type-label">{type}</div>
          <div className="icon-menu">
            {open ? (
              <KeyboardArrowUpIcon fontSize="large" />
            ) : (
              <KeyboardArrowDownIcon fontSize="large" />
            )}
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
            width: '300px'
          }
        }}>
        <MenuItem
          sx={{
            fontSize: '20px',
            fontFamily: 'Montserrat'
          }}
          onClick={() => pickType(0, 'Relevé de portefeuille')}
          disableRipple>
          Relevé de portefeuille
        </MenuItem>
        <Divider sx={{ my: 3, width: '22%', marginLeft: '4%' }} />
        <MenuItem
          sx={{
            fontSize: '20px',
            fontFamily: 'Montserrat'
          }}
          onClick={() => pickType(1, 'Historique des opérations')}
          disableRipple>
          Historique des opérations
        </MenuItem>
        <Divider sx={{ my: 3, width: '22%', marginLeft: '4%' }} />
        <MenuItem
          sx={{
            fontSize: '20px',
            fontFamily: 'Montserrat'
          }}
          onClick={() => pickType(2, 'Vl & Performances')}
          disableRipple>
          Vl & Performances
        </MenuItem>
      </Menu>
    </div>
  );
}
