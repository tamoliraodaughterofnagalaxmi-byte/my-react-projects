import { User} from "lucide-react"
import { useNavigate } from "react-router-dom"
function Dictionary(){
    const navigate = useNavigate()
    return(
        <div className="container">
            <div>
            <h1>User Dictionary</h1>
            <div className="buttons">
            <button className="akshaybtn" onClick ={()=>navigate("/user/1")}><User size ={18} />Akshay Kadam</button>
            <button className="priyabtn" onClick ={()=>navigate("/user/2")}><User size ={18} />Priya Sharma</button>
            <button className="tusharbtn" onClick ={()=>navigate("/user/3")}><User size ={18} />Tushar Shinde</button>
            </div>
            </div>
        </div>
    )
}
export default Dictionary