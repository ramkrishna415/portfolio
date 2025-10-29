import "./styles.css";
import emailIcon from "../../assets/email-icon.svg";
import phoneIcon from "../../assets/phone-icon.svg"
import { Form } from "../Form/Form";


export function Contact(){

  return(
    <div className="contact-container" id="contact">
      <header>
        <h2>Contact</h2>
        <p>Ready to get started on your project? </p>
        <p>Contact me now for a Free consultation.</p>
      </header>
      <div className="contacts">
        <div>
        <a href="mailto:goluupadhyay600@gmail.com"><img src={emailIcon} alt="Email" /></a> 
          <a href="mailto:goluupadhyay600@gmail.com">goluupadhyay600@gmail.com</a>
        </div>
        <div>
        <a href="tel:+916207448181"><img src={phoneIcon} alt="Phone No" /></a>
          <a href="tel:+916207448181">(+91) 6207448181</a>
        </div>  
      </div>
      <Form></Form>
    </div>
  )
}