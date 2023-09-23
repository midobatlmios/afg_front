import React from 'react';

import './EspaceClient.scoped.scss';
import { bool, string } from 'prop-types';
import { Tooltip } from '@mui/material';

PdfItem.propTypes = {
  isDesktop: bool,
  title: string,
  subTitle: string,
  url: string
};
export function PdfItem({ subTitle, url }) {
  const onClickDownloadPdf = () => {
    fetch('https://www.afgassetmanagement.com/admin' + url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/pdf'
      }
    })
      .then((response) => response.blob())
      .then((blob) => {
        // Create blob link to download
        const url = window.URL.createObjectURL(new Blob([blob]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', subTitle);

        // Append to html link element page
        document.body.appendChild(link);

        // Start download
        link.click();

        // Clean up and remove the link
        link.parentNode.removeChild(link);
      });
  };
  return (
    <div onClick={() => onClickDownloadPdf()} className="ec-doc-pdf">
      <div className="ec-doc-pdf-container">
        <div className="doc-pdf-img-container">
          <img
            className="ec-doc-pdf-img" alt=""
            src={`${process.env.REACT_APP_API_URI}/uploads/download_pdf_c4b3c1fe5d.svg`}
          />
        </div>
        <Tooltip title={subTitle}>
          <div className="ec-pdf-sub-title">{subTitle}</div>
        </Tooltip>
      </div>
    </div>
  );
}
