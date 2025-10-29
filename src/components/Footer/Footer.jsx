// import { Container } from './styles'
// import reactIcon from '../../assets/react-icon.svg'
// import linkedin from '../../assets/linkedin.svg'
// import githubIcon from '../../assets/github.svg'
// import whatsapp from '../../assets/whatsapp.svg'
// import telegram from '../../assets/telegram.svg'
// //import instagramIcon from '../../assets/instagram.svg'

// export function Footer() {
//   return (
//     <Container className="footer">
//       <a href="https://Ramkrishna upadhyaa.in" className="logo">
//         <span>www.Ramkrishna</span>
//         <span>Upadhyay.in</span>
//       </a>
//       <div>
//         <p>
//           This Website was made with <img src={reactIcon} alt="React" />
//           {/* <span>❤️</span> */}
//         </p>
//       </div>
//       <div className="social-media">
//         <a
//           href="https://www.linkedin.com/in/ramkrishna-upadhyay"
//           target="_blank"
//           rel="noreferrer"
//         >
//           <img src={linkedin} alt="Linkedin" />
//         </a>
//         <a
//           href="https://github.com/ramkrishna415"
//           target="_blank"
//           rel="noreferrer"
//         >
//           <img src={githubIcon} alt="GitHub" />
//         </a>
//         <a
//           href="https://api.whatsapp.com/send/?phone=%2B919630576848&text=Hello+Ramkrishna+I+found+your+contact+through+portfolio+site.%0A%0A"
//           target="_blank"
//           rel="noreferrer"
//         >
//           <img src={whatsapp} alt="Whatsapp" />
//         </a>
//         <a
//           href="https://t.me/ramkrishna"
//           target="_blank"
//           rel="noreferrer"
//         >
//           <img src={telegram} alt="telegram" />
//         </a>
       
//       </div>
//     </Container>
//   )
// }





import React from 'react';
import './styles.css';
import reactIcon from '../../assets/react-icon.svg';
import linkedin from '../../assets/linkedin.svg';
import githubIcon from '../../assets/github.svg';
import whatsapp from '../../assets/whatsapp.svg';
import telegram from '../../assets/telegram.svg';

export function Footer() {
  return (
    <footer className="footer-container">
      <a href="https://ramkrishnaupadhyay.in" className="logo">
        <span>www.Ramkrishna</span>
        <span>Upadhyay.in</span>
      </a>
      <div>
        <p>
          This Website was made with <img src={reactIcon} alt="React" />
          {/* <span>❤️</span> */}
        </p>
      </div>
      <div className="social-media">
        <a
          href="https://www.linkedin.com/in/ramkrishna-upadhyay"
          target="_blank"
          rel="noreferrer"
        >
          <img src={linkedin} alt="Linkedin" />
        </a>
        <a
          href="https://github.com/ramkrishna415"
          target="_blank"
          rel="noreferrer"
        >
          <img src={githubIcon} alt="GitHub" />
        </a>
        <a
          href="https://api.whatsapp.com/send/?phone=%2B919630576848&text=Hello+Ramkrishna+I+found+your+contact+through+portfolio+site.%0A%0A"
          target="_blank"
          rel="noreferrer"
        >
          <img src={whatsapp} alt="Whatsapp" />
        </a>
        <a
          href="https://t.me/ramkrishna"
          target="_blank"
          rel="noreferrer"
        >
          <img src={telegram} alt="telegram" />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
