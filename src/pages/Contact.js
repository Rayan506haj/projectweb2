import React ,{useState} from "react";
import img from '../assets/img.jpg';
import '../styles/Contact.css'
function Contact() {
    const [state, setState] = useState({ fname: "", email: "" , phone:""});
    const [submittedData, setSubmittedData] = useState(null);
  
    const handleChange = e =>{
      const name = e.target.name;
      const value = e.target.value;
      
  
      setState({ ...state, [name] : value });
  
    };
    const handleSubmit = e => {
      
      e.preventDefault();
      setSubmittedData(state); 
      setState({ fname: "", email: "" , phone:""}); 
      
    };
  
    return (
      <div className="contact">
        <div className="leftSide" style={{ backgroundImage: `url(${img})` }} >
        </div>
        <div className="rightSide">
          <p> Please fill this form to recieve new events via email and SMS message</p>
  
          <form id="contact-form" >
            <label htmlFor="name">Full Name</label>
            <input name="fname" placeholder="Enter full name..." type="text" value={state.fname}  onChange={handleChange}/>
            
            <label htmlFor="email">Email</label>
            <input name="email" placeholder="Enter email..." type="email" value={state.email}  onChange={handleChange} />

            <label htmlFor="name">Phone number</label>
            <input name="phone" placeholder="Enter phone number..." type="text" value={state.phone} onChange={handleChange}/>
            
            <button type="submit" onClick = {handleSubmit}> Confirm</button>
          </form>
          {submittedData &&(
          <table>
            <thead>
              <tr>
                <th>name</th>
                <th>email</th>
                <th>phone number</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{submittedData.fname} </td>
                <td>{submittedData.email} </td>
                <td>{submittedData.phone} </td>
              </tr>
            </tbody>
          </table>
          )}
        </div>
      </div>
    );
  }
  
  export default Contact;
  