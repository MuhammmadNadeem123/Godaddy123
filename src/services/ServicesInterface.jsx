import React from 'react';
import EmailInterface from '../Domain/EmailInterface';
import WebsiteBuilder from '../Domain/WebsiteBuilder';
import HostingPage from '../Domain/HostingPage';
import WordPressHosting from '../Domain/WordPressHosting';
import SSLCertificate from '../Domain/SSLCertificate';

const ServiceInterface = ({ imageType }) => {
  switch (imageType) {
    case 'email':
      return <EmailInterface />;
    case 'website':
      return <WebsiteBuilder />;
    case 'hosting':
      return <HostingPage />;
    case 'wordpress':
      return <WordPressHosting />;
    case 'ssl':
      return <SSLCertificate />;
    default:
      return null;
  }
};

export default ServiceInterface;