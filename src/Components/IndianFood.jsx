

// import React from 'react';
// import { Card } from './Card';
// import { indianRecipes } from './Indianrecipes';

// export const IndianFood = ({ searchQuery }) => {
//   const filteredRecipes = indianRecipes.filter((item) =>
//     item.title.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   return (
//     <div className="india-page">
//       <div className="card-grid">
//         {filteredRecipes.length > 0 ? (
//           filteredRecipes.map((item, index) => (
//             <Card
//               key={index}
//               image={item.image}
//               title={item.title}
//               recipe={item.recipe}
//             />
//           ))
//         ) : (
//           <p style={{ marginLeft: '30px', fontWeight: '600' }}>
//             No dishes match your search.
//           </p>
//         )}
//       </div>
//     </div>
//   );
// };

// import React from 'react';
// import { Card } from './Card';
// import { indianRecipes } from './Indianrecipes';

// export const IndianFood = ({ searchQuery }) => {
//   const filteredRecipes = indianRecipes.filter((item) =>
//     item.title.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   return (
//     <div className="india-page">
//       <div className="card-grid">
//         {filteredRecipes.length > 0 ? (
//           filteredRecipes.map((item, index) => (
//             <Card
//               key={index}
//               image={item.image}
//               title={item.title}
//               recipe={item.recipe}
//             />
//           ))
//         ) : (
//           <p style={{ marginLeft: '30px', fontWeight: '600' }}>
//             No dishes match your search.
//           </p>
//         )}
//       </div>
//     </div>
//   );
// };


import React from 'react';
import { Card } from './Card';
import { indianRecipes } from './Indianrecipes';
import './IndianFood.css'; // ✅ Make sure to import your CSS

export const IndianFood = ({ searchQuery }) => {
  const filteredRecipes = indianRecipes.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="india-page">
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
            No dishes match your search.
          </p>
        )}
      </div>
    </div>
  );
};
