
import React from 'react';
import { Card } from './Card';
import { koreanRecipes } from './koreanRecipes';

export const KoreanFood = ({ searchQuery }) => {
  const filteredRecipes = koreanRecipes.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="ko-page">
      <div className="card-grid">
        {filteredRecipes.length > 0 ? (
          filteredRecipes.map((item, index) => (
            <Card
              key={index}
              image={item.image}
              title={item.title}
              recipe={item.recipe}
            />
          ))
        ) : (
          <p style={{ marginLeft: '30px', fontWeight: '600' }}>
            No Korean dishes found matching your search.
          </p>
        )}
      </div>
    </div>
  );
};
