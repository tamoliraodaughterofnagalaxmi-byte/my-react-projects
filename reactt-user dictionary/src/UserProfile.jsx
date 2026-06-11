import { useParams, useNavigate } from "react-router-dom"
import { Mail, Calendar, MapPin, Briefcase, Globe, User } from "lucide-react"
import users from "./data"

function UserProfile() {
  const { id } = useParams()
  const navigate = useNavigate()
  const user = users.find(u => u.id == id)

  return (
    <div className="profile" style={{backgroundColor:user.color}}>
      <User size={60} />
      <h2>{user.name}</h2>
      <p>{user.bio}</p>
      <p><Mail size={16} /> {user.email}</p>
      <p><Calendar size={16} /> Age: {user.age}</p>
      <p><MapPin size={16} /> {user.location}</p>
      <p><Briefcase size={16} /> {user.job}</p>
      <p><Globe size={16} /> {user.website}</p>
      <p><Calendar size={16} /> Joined: {user.joined}</p>
      <button onClick={() => navigate("/")}>Back</button>
    </div>
  )
}
export default UserProfile


