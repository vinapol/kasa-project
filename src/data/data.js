import { useState, useEffect } from 'react';

export const useLogements = () => {
  const [data, setData] = useState([]); 
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    //fetch('http://localhost:8080/api/properties')
    fetch('http://localhost:5173/logements.json') //- à utiliser si on ne veux pas du Docker
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Erreur API :", err);
        setIsLoading(false);
      });
  }, []);

  return { data, isLoading };
};
