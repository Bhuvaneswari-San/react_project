import React from 'react';


function Button() {
  function Jewelry(){
    return(
      <></>
    )
  }
  return (
    <div className="btn-group m-4" role="group" aria-label="Basic radio toggle button group">
      <input 
        type="radio" 
        className="btn-check" 
        name="btnradio" 
        id="btnradio1" 
        autoComplete="off" 
        defaultChecked 
      />
      <label className="btn btn-outline-primary" htmlFor="btnradio1">
        All
      </label>

      <input 
        type="radio" 
        className="btn-check" 
        name="btnradio" 
        id="btnradio2" 
        autoComplete="off" 
      />
      <label className="btn btn-outline-primary" htmlFor="btnradio2" >
        Men's Clothing
      </label>

      <input 
        type="radio" 
        className="btn-check" 
        name="btnradio" 
        id="btnradio3" 
        autoComplete="off" 
      />
      <label className="btn btn-outline-primary onClick={Jewelry}" htmlFor="btnradio3">
        Jewelry
      </label>

      <input 
        type="radio" 
        className="btn-check" 
        name="btnradio" 
        id="btnradio4" 
        autoComplete="off" 
      />
      <label className="btn btn-outline-primary" htmlFor="btnradio4">
        Electronics
      </label>

      <input 
        type="radio" 
        className="btn-check" 
        name="btnradio" 
        id="btnradio5" 
        autoComplete="off" 
      />
      <label className="btn btn-outline-primary" htmlFor="btnradio5">
        Women's Clothing
      </label>
    </div>
  );
}

export default Button;
