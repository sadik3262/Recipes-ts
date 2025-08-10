import React from 'react';

interface ViewRecipeProps {
  url: string;
}

const ViewRecipe: React.FC<ViewRecipeProps> = ({ url }) => {
  if (!url) return null; 

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="text-green-600 font-medium hover:underline"
    >
      View Recipe
    </a>
  );
};

export default ViewRecipe;
