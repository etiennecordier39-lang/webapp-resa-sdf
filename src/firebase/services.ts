export const calculatePrice = (
  basePrice: number, 
  isGrandeSalle: boolean, 
  isLocal: boolean
): number => {
  let total = basePrice;
  
  // Règle : Grande salle +50%
  if (isGrandeSalle) total *= 1.5;
  
  // Règle : Hors commune +100% (double le prix)
  if (!isLocal) total *= 2;
  
  return total;
};