import React, { Suspense } from 'react'
import Countries from './Components/Countries/Countries'


const fetchCountries = async() => {
  const res = await fetch('https://openapi.programming-hero.com/api/all');
  return res.json();
}

const App = () => {

  const countriesPromise = fetchCountries();
  
  return (

    <div>
      <Suspense fallback={<h1>Loading...</h1>}>
      <Countries countriesPromise={countriesPromise}></Countries>
      </Suspense>
    </div>
  )
}

export default App
