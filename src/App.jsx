import { Suspense } from 'react'
import './App.css'
import Countries from './components/Countries/Countries';

const countriesPromise = fetch (`https://openapi.programming-hero.com/api/all`)
  .then (res => res.json())

function App() {
 

  return (
    <>
          
      {/* <h1>ProHero Mission 2 Module 10: React</h1> */}

      
      <Suspense fallback = {<p>Countries loading ........</p>}>
          <Countries countriesPromise = {countriesPromise}></Countries>
      </Suspense>

      
      
    </>
  )
}

export default App
