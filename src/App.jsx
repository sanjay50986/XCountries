import React, {useEffect, useState } from 'react'
import Country from './Country'

const App = () => {

  const [flagData, setflagData] = useState([])

 useEffect(() => {
  const fetchData = async () => {
    try {
      const res = await fetch("https://xcountries-backend.labs.crio.do/all")
      const data = await res.json()
      setflagData(data)
    } catch (error) {
      console.error("Error fetching data:", error)
    }
  }

  fetchData()

 }, [])

 console.log(flagData)
  return (
    <div style={{
      display: "flex",
      flexWrap: "wrap",
      gap: "15px",
      margin: "20px 100px"
    }}>
      {flagData.map((item) => (
        <Country
        data = {item}
        key={item.abbr}
        />
      ))}
    </div>
  )
}

export default App