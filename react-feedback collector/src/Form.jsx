import React ,{useState} from 'react'
function Form(){
    //creating states to track inputs
const [userName,setUserName]=useState("")
const [userFeedback,setUserFeedback]=useState("")
  //to hold the data after clicking
const [submittedDetails,setSubmittedDetails]=useState(null);
const handleNameChange = (event) =>{
    setUserName(event.target.value);
};
const handleFeedbackChange = (event) =>{
    setUserFeedback(event.target.value);
};

const handleSubmit = (event) => {
    event.preventDefault();//stops the page from refreshing
  if(userName.trim() ==="" || userFeedback.trim() === ""){
    alert("please fill in both fields!");
    return
  }
  setSubmittedDetails({
    name: userName,
    text:userFeedback
  });
    
};
return(
    <div className ="container">
        <h1>Feedback Collector</h1>
        <form>
            <div>
        <label htmlFor="nameInput">Name:</label><br/>
        <input  id="nameInput" type="text" placeholder="Your name" value={userName} onChange={handleNameChange}/><br/>
         <label htmlFor="feedbackInput">Feedback:</label><br/>
          <input  id="feedbackInput" type="text" placeholder="Your  Feedback" value={userFeedback} onChange={handleFeedbackChange} />
             </div>
             <button className="btn" onClick={handleSubmit}>Submit</button> 
        </form>  
        <div>
          {submittedDetails &&(
            <div>
                <p>Name:{submittedDetails.name}   Feedback:{submittedDetails.text}</p>
            </div>
          )}
        </div>   
    </div>
    );
}
export default Form 