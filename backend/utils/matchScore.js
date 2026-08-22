// Utility to calculate similarity score between two items
export const calculateMatchScore = (lostItem, foundItem) => {
  let score = 0;
  if (lostItem.category === foundItem.category) score += 40;
  if (lostItem.location === foundItem.location) score += 30;
  return score;
};
