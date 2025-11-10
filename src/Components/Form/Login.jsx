import { useRef, useState } from "react";

export default function Login() {
    const [errore, seterrore] = useState({
        firstName:"",
        emial:""
      })
     
    const email=useRef()
    const firstName=useRef()
     const handelSubmit =(event)=>{
        event.preventDefault()
    
          const errors={
            firstName:"",
            email:""
          }
          if(firstName.current.value==''){
            errors.firstName="please enter valid value"
          }
          if(email.current.value==''||email.current.value.length>9){
            errors.email="please enter valid email"
          }
          console.log(errors);
          seterrore(errors)
     };
     
      return (
        <form  className="container mt-4 w-50" onSubmit={handelSubmit}>
    
          <div className="mb-3">
            <label className="form-label">First Name</label>
            <input ref={firstName}
              className={`form-control ${errore.firstName?'is-invalid':""} `} />
            {errore.firstName&&<h4 style={{color:"red"}}>{errore.firstName}</h4>}
          </div>
    
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input  ref={email} className={`form-control `} />
           
          </div>
    
          <button type="submit" className="btn btn-primary">Submit</button>
        </form>
      );
}
    