import React from 'react';

const Footer = () => {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white px-4 py-4 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} . All rights reserved.
    </footer>
  );
};

export default Footer;
