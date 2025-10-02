
import React, { useState } from 'react';
import { Card } from './Card';
import { allRecipes } from './allRecipes';

export const All = ({ searchQuery }) => {
  const [ordered, setOrdered] = useState(false);

  const handleOrder = () => {
    setOrdered(true);
  };

  const filteredRecipes = allRecipes.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="all-page">
      <div className="card-grid">
        {filteredRecipes.length > 0 ? (
          filteredRecipes.map((item, index) => (
            <Card
              key={index}
              image={item.image}
              title={item.title}
              recipe={item.recipe}
              onOrder={handleOrder}
            />
          ))
        ) : (
          <p style={{ marginLeft: '30px', fontWeight: '600' }}>
            No dishes match your search.
          </p>
        )}
      </div>

      {ordered && (
        <div
          style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            backgroundColor: '#ff4d4f',
            color: 'white',
            padding: '12px 16px',
            borderRadius: '50%',
            boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
            fontSize: '20px',
            zIndex: 1000,
            cursor: 'pointer',
          }}
        >
          🛒
        </div>
      )}
    </div>
  );
};
