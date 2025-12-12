import React from 'react';
import './Supporters.css';

function Supporters() {
  const supporters = [
    {
      name: 'Bank of America',
      logo: 'https://cdn.kastatic.org/images/supporters-logos/bank-of-america-dark-gray@2x.png'
    },
    {
      name: 'College Board',
      logo: 'https://cdn.kastatic.org/images/supporters-logos/college-board-dark-gray@2x.png'
    },
    {
      name: 'Ann & John Doerr',
      logo: 'https://cdn.kastatic.org/images/supporters-logos/ann-and-john-doerr-dark-gray@2x.png'
    },
    {
      name: 'Bill & Melinda Gates Foundation',
      logo: 'https://cdn.kastatic.org/images/supporters-logos/gates-foundation-dark-gray@2x.png'
    },
    {
      name: 'Lemann Foundation',
      logo: 'https://cdn.kastatic.org/images/supporters-logos/lemann-foundation-dark-gray@2x.png'
    },
    {
      name: 'Carlos Rodriguez-Pastor',
      logo: 'https://cdn.kastatic.org/images/supporters-logos/carlos-rodriguez-pastor-dark-gray@2x.png'
    },
    {
      name: 'Tata Trusts',
      logo: 'https://cdn.kastatic.org/images/supporters-logos/tata-trusts-dark-gray@2x.png'
    },
    {
      name: 'Valhalla Foundation',
      logo: 'https://cdn.kastatic.org/images/supporters-logos/valhalla-dark-gray@2x.png'
    }
  ];

  return (
    <section className="supporters">
      <div className="supporters-inner">
        <h2 className="supporters-heading">Key supporters</h2>
        
        <div className="supporters-grid">
          {supporters.map((supporter, index) => (
            <div key={index} className="supporter-box">
              <img src={supporter.logo} alt={supporter.name} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Supporters;
