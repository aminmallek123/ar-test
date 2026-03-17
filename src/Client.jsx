import { useState } from 'react';
const Client = () => { 
   const [data,setData] = useState({
    "nom":"folen",
    "age": 23,
    "ville":"Paris"

   })
  return (
    <div>
      <h1>Client Component {data.nom}</h1>
      <p>adress : {data.ville}
        <button onClick={() => setData({...data, ville: "Lille"})}>Change Ville</button>
      </p>
    </div>
  );
}
export default Client;