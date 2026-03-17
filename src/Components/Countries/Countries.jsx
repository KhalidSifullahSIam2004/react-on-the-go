import React, { use, useState } from 'react'
import Country from '../Country/Country';
import './Countries.css'

const Countries = ({countriesPromise}) => {

  const [visitedCountries, setVisitedCountries] = useState([]);
  const [visitedFlags, setVisitedFlags] = useState([]);

  const handleVisitedCountries = (country) => {
    setVisitedCountries([...visitedCountries, country]);
  }


  const handleVisitedFlag = (country) => {
    setVisitedFlags([...visitedFlags, country]);
  }



    const countriesData = use(countriesPromise);
    const countries = countriesData.countries;



  return (
    <div>


    <h1>visited countries {countries.length}</h1>
    <h3>Total country visited: {visitedCountries.length}</h3>
    <h3>Total flags visited: {visitedFlags.length}</h3>

    <ol>
      {
        visitedCountries.map(visitedCountry => <li key={visitedCountry.name.common}>{visitedCountry.name.common}</li>)
      }
    </ol>
    <div className='visited-flags-container'>
    {
      visitedFlags.map(visitedFlag => <img key={visitedFlag.name.common} src={visitedFlag.flags.flags.png} alt={visitedFlag.flags.flags.alt} />)
    }
    </div>
    <div className='countries'>
      {
        countries.map(country => <Country country={country} handleVisitedCountries={handleVisitedCountries} handleVisitedFlag={handleVisitedFlag} key={country.name.common}></Country>)
      }
      </div>


    </div>
  )
}

export default Countries
