import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Registration() {
  const [name, setName] = useState();
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  function getData(e) {
    // alert(name + email + password);
    e.preventDefault();

    const data=[name,email,password]
    console.log(data)
  }
  return (
    <>
      <h1>Registration Form</h1>
      <form>
        <div className="mb-3">
          <label htmlFor="exampleInputName1" className="form-label">
            Full name
          </label>
          <input
            type="text"
            onChange={(e) => setName(e.target.value)}
            className="form-control"
            id="exampleInputName1"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="exampleInputEmail1" className="form-label">
            Email address
          </label>
          <input
            type="email"
            onChange={(e) => setEmail(e.target.value)}
            className="form-control"
            id="exampleInputEmail1"
            aria-describedby="emailHelp"
          />
          <div id="emailHelp" className="form-text">
            We’ll never share your email with anyone else.
          </div>
        </div>
        <div className="mb-3">
          <label htmlFor="exampleInputPassword1" className="form-label">
            Password
          </label>
          <input
            type="password"
            onChange={(e) => setPassword(e.target.value)}
            className="form-control"
            id="exampleInputPassword1"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="exampleInputConfirmPassword1" className="form-label">
            Confirm password
          </label>
          <input
            type="password"
            className="form-control"
            id="exampleInputConfirmPassword1"
          />
        </div>
        <div className="mb-3 form-field">
          <input type="checkbox" id="exampleCheck1" className="check" />
          <label htmlFor="exampleCheck1">
            I agree to the terms and conditions
          </label>
        </div>
        <button
          type="submit"
          onClick={getData}
          className="btn-solid theme-primary"
        >
          Register
        </button>
      </form>
    </>
  );
}

export default Registration;
