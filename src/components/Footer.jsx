import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-info">
          <div className="footer-authors">
            <p className="footer-label">Realizado por:</p>
            <div className="author-tags">
              <span className="author-tag">Valentino Sapone - 3222519</span>
              <span className="author-tag">Bruno Conde - 309014</span>
            </div>
          </div>
          <div className="footer-brand">
            <p className="university-name">Universidad ORT Uruguay</p>
            <p className="copyright"> 2026 Bodega VB.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
