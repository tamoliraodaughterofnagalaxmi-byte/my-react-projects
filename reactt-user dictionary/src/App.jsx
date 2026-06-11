import { BrowserRouter,Routes,Route } from "react-router-dom"
import Dictionary from './Dictionary.jsx'
import UserProfile from './UserProfile'
function App(){
  return(
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Dictionary />} />
      <Route path="/user/:id" element={<UserProfile/>} />
    </Routes>
    </BrowserRouter>
  )
}
export default App