
import axios from "axios"
import React, { useState, useEffect, use } from 'react'
import './App.css'
import DbzContainer from './components/DbzCarts'



function App() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  

  useEffect(() => {
    axios
      .get('https://dragonball-api.com/api/characters?race=Saiyan') // Replace with the actual API endpoint
      .then((response) => {
        const data = Array.isArray(response.data) ? response.data : response.data.items;
        console.log(response.data);
        setCharacters(data);
        setLoading(false);
      })
      .catch((err) => {
        setError('Failed to load Dragon Ball characters.');
        setLoading(false);
        console.error(err);
      });
  }, []);
  

  return (
    <>
    <DbzContainer characters={characters}/>
    </>
  )
}

export default App
