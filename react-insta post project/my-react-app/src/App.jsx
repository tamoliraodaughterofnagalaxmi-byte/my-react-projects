import Card from './Card.jsx'
import insta1 from './assets/insta1.jpg'
import insta2 from './assets/insta2.jpg'
import insta3 from './assets/insta3.jpg'
import './index.css'

function App() {
  return (
    <div class="cards">
      <h1>Mini Image Feed</h1>
      <Card image={insta1} name="Priya" like=" ❤️(11k)" />
      <Card image={insta2} name="Riya" like=" ❤️(51k)" />
      <Card image={insta3} name="Shivani" like=" ❤️(1M)" />
    </div>
  );
}

export default App;