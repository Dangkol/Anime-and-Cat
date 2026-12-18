import React from 'react'
import { useState, useEffect } from 'react'

const Greetings = ({pageTitle,name,}) => {
  const[fName, setFName] = useState("Daniel Pening");
  const[lName, setLName] = useState("Pening");
  const[contactNumber, setContactNumber] = useState ("+92553532313");

  return (
    <div>
      <h1>Welcome to {pageTitle} Page!</h1>
      <h3>Greetings from: {name}</h3> 

      {/*Home page*/}
      {pageTitle === "Home"&&(
        <>
      <label>First Name</label>
      <input type="text"value={fName} onChange={(event)=> setFName(event.target.value)}/> 
      <h1>{fName}</h1>
      </>
    )}
      {/*About page*/}
      {pageTitle === "About"&&(
        <>
      <label>Last Name</label>
      <input type="text"value={lName} onChange={(event)=> setLName(event.target.value)}/> 
      <h1>{lName}</h1>
         </>

      )}
      
      {/*Contact page*/}
      {pageTitle === "Contact"&&(
        <>
        <label>Contact Number</label>
      <input type="text"value={contactNumber} onChange={(event)=> setContactNumber(event.target.value)}/> 
      <h1>{contactNumber}</h1>
      </>

      )}
</div>
  )
}
  
export default Greetings;
