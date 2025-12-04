import React from 'react'

const Country = ({data}) => {
  return (
    <div style={{
        border: "1px solid grey",
        borderRadius: "8px",
        padding: "20px",
        width: '150px',
        textAlign: "center"
    }}>

        <img src= {data.flag} height={100} width={100} alt={data.name} />
        <h4 >{data.name}</h4>
    </div>
  )
}

export default Country