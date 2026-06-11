import React from "react";
import Card from './Card.jsx'
import insta1 from './images/insta1.jpg'
import insta2 from './images/insta2.jpg'
import insta3 from './images/insta3.jpg'
import './index.css'
function App() {
   return(
      <div>
      <div>
         <h1>Mini Image Feed</h1>
    <Card image={insta1} name="Priya" like="&#x2764like(11k)"></Card>
    <Card image={insta2} name="Riya"  like="&#x2764like(1M)"></Card>
     <Card image={insta3} name="Shivani"  like="&#x2764like(1M)"></Card>
    </div>
    </div>
   );
}
export default App;