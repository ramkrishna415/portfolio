import React from "react";
import "./Project.css";
import githubIcon from "../../assets/github.svg";
import externalLink from "../../assets/external-link.svg";
import ScrollAnimation from "react-animate-on-scroll";

function Project() {
  return (
    <div className="project-container" id="project">
      <h2>My Projects</h2>
      <div className="projects">


<ScrollAnimation animateIn="flipInX">
          <div className="project">
            <header>
              <svg
                width="50"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#23ce6b"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <title>Folder</title>
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
              </svg>
              <div className="project-links">
                <a
                  href="https://github.com/ramkrishna415/shop_mart"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={githubIcon} alt="Visit site" />
                </a>
                <a
                  href="https://shop-mart-8o6y.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={externalLink} alt="Visit site" />
                </a>
              </div>
            </header>
            <div className="body">
              <h3>Shop_Mart</h3>
              <p>
               Developed an e-commerce web application
                Shop_Mart using the MERN stack, enabling
                 users to browse products, add items to the cart, 
                 and place orders through a responsive and user-friendly
                  interface, leveraging MongoDB for data management 
               and Express.js for secure backend operations.
              </p>
                
            </div>
            <footer>
              <ul className="tech-list">
                <li>React.js</li>
                <li>Node.js</li>
                <li>Express.js</li>
                <li>MongoDB</li>
              </ul>
            </footer>
          </div>
        </ScrollAnimation>

         <ScrollAnimation animateIn="flipInX">
          <div className="project">
            <header>
              <svg
                width="50"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#23ce6b"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <title>Folder</title>
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
              </svg>
              <div className="project-links">
                <a
                  href="https://github.com/ramkrishna415/CyberShield-AI"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={githubIcon} alt="Visit site" />
                   <a
                  href="https://cybershield-2lyq.onrender.com/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={externalLink} alt="Visit site" />
                </a>
                </a>
              </div>
            </header>
            <div className="body">
              <h3>CyberShield AI</h3>
              <p>
             A full-stack AI-powered cybersecurity 
             platform that analyzes threats, detects vulnerabilities, 
             and provides actionable security insights in real-time.
              </p>
            </div>
            <footer>
              <ul className="tech-list">
                
                <li>React.js</li>
                <li> TypeScript</li>
                <li>Flask (Python)</li>
                 <li>mongoDB</li>
              </ul>
            </footer>
          </div>
        </ScrollAnimation>

        {/* boltgpt */}

         <ScrollAnimation animateIn="flipInX">
          <div className="project">
            <header>
              <svg
                width="50"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#23ce6b"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <title>Folder</title>
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
              </svg>
              <div className="project-links">
                <a
                  href="https://github.com/ramkrishna415/BoltGpt"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={githubIcon} alt="Visit site" />
                   <a
                  href="https://boltgpt-bpj0.onrender.com/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={externalLink} alt="Visit site" />
                </a>
                </a>
              </div>
            </header>
            <div className="body">
              <h3>BoltGPT</h3>
              <p>
              BoltGPT is a high-performance, full-stack AI 
              conversational platform built using the MERN stack. The application
               leverages the Groq Cloud API to provide lightning-fast, near-instantaneous
                AI responses, mimicking the seamless user experience of
               ChatGPT but with optimized inference speed.
              </p>
            </div>
            <footer>
              <ul className="tech-list">
                
                <li>React.js</li>
                <li>Node.js</li>
                <li>Express.js</li>
                 <li>mongoDB</li>
              </ul>
            </footer>
          </div>
        </ScrollAnimation>

        {/* //my servises  */}

        <ScrollAnimation animateIn="flipInX">
          <div className="project">
            <header>
              <svg
                width="50"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#23ce6b"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <title>Folder</title>
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
              </svg>
              <div className="project-links">
                <a
                  href="https://github.com/ramkrishna415/myServices"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={githubIcon} alt="Visit site" />
                   <a
                  href="https://capable-parfait-3f5ff7.netlify.app/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={externalLink} alt="Visit site" />
                </a>
                </a>
              </div>
            </header>
            <div className="body">
              <h3>myServices</h3>
              <p>
              Developed a service-oriented web application, MyServices,
               offering comprehensive digital solutions including Web Development,
                Website Bug Fixing, AI Chatbot Development, and Document Modification,
                 enabling clients to explore services and submit inquiries seamlessly 
                 through a responsive and user-friendly interface.
              </p>
            </div>
            <footer>
              <ul className="tech-list">
                
                <li>React.js</li>
                
              </ul>
            </footer>
          </div>
        </ScrollAnimation>


        <ScrollAnimation animateIn="flipInX">
          <div className="project">
            <header>
              <svg
                width="50"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#23ce6b"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <title>Folder</title>
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
              </svg>
              <div className="project-links">
                <a
                  href="https://github.com/ramkrishna415/ApnaVideocall"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={githubIcon} alt="Visit site" />
                   <a
                  href="https://apnavideocallfrontend-7ht9.onrender.com/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={externalLink} alt="Visit site" />
                </a>
                </a>
              </div>
            </header>
            <div className="body">
              <h3>ApnaVideoCall</h3>
              <p>
               Developed a real-time video calling web 
               application using the MERN stack, WebRTC, and Socket.io, 
               enabling users to initiate and join video calls seamlessly
                through an interactive interface, leveraging peer-to-peer
                communication for low latency and high-quality streaming.
              </p>
            </div>
            <footer>
              <ul className="tech-list">
                
                <li>React.js</li>
                <li>Node.js</li>
                <li>Express.js</li>
              </ul>
            </footer>
          </div>
        </ScrollAnimation>


         <ScrollAnimation animateIn="flipInX">
          <div className="project">
            <header>
              <svg
                width="50"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#23ce6b"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <title>Folder</title>
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
              </svg>
              <div className="project-links">
                <a
                  href="https://github.com/ramkrishna415/demo-project"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={githubIcon} alt="Visit site" />
                </a>
                <a
                  href="https://demo-project-2-ytsy.onrender.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={externalLink} alt="Visit site" />
                </a>
              </div>
            </header>
            <div className="body">
              <h3>Airbnb clone</h3>
              <p>
                A full-stack web application developed with Node.js
                 and Express for the backend, MongoDB Atlas for cloud 
                 database management,
                 and HTML, CSS, and JavaScript for the frontend
              </p>
            </div>
            <footer>
              <ul className="tech-list">
              
                <li>HTML</li>
                <li>CSS</li>
                <li>JavaScript</li>
                <li>mongoDB</li>
              </ul>
            </footer>
          </div>
        </ScrollAnimation>




        <ScrollAnimation animateIn="flipInX">
          <div className="project">
            <header>
              <svg
                width="50"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#23ce6b"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <title>Folder</title>
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
              </svg>
              <div className="project-links">
                <a
                  href="https://github.com/ramkrishna415/linkdinClone"
                 
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={githubIcon} alt="GitHub" />
                   <a
                  href="https://linkdin-clone-theta.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={externalLink} alt="Visit site" />
                </a>
                </a>
              </div>
            </header>
            <div className="body">
              <h3>LinkedIn Clone</h3>
              <p>
                Built a full-stack social networking platform using MERN stack,
                featuring user authentication, profile management, post
                creation, likes, comments, and connections with a responsive
                interface.
              </p>
                
            </div>
            <footer>
              <ul className="tech-list">
                <li>Express.js</li>
                <li>React.js</li>
                <li>Node.js</li>
                 <li>next.js</li>
                 <li>mongoDB</li>
              </ul>
            </footer>
          </div>
        </ScrollAnimation>

        

        

       
         <ScrollAnimation animateIn="flipInX">
          <div className="project">
            <header>
              <svg
                width="50"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#23ce6b"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <title>Code</title>
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
              </svg>
              <div className="project-links">
                <a
                  href="https://github.com/ramkrishna415/ZerodhaClone"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={githubIcon} alt="Visit site" />
                </a>
                {/* <a
                  href=""
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={externalLink} alt="Visit site" />
                </a> */}
              </div>
            </header>
            <div className="body">
              <h3>ZerodhaClone</h3>
              <p>
               Full-stack stock trading platform inspired by
                Zerodha, built with the MERN stack. Features,
                 real-time market data, buy/sell execution, portfolio tracking,
                  and order history. Responsive design and API integration deliver a smooth,
                professional trading experience.
              </p>
            </div>
            <footer>
              <ul className="tech-list">
               <li>React.js</li>
                <li>Node.js</li>
                <li>Express.js</li>
                <li>MongoDB</li>
              </ul>
            </footer>
          </div>
        </ScrollAnimation> 

        {/* <ScrollAnimation animateIn="flipInX">
          <div className="project">
            <header>
              <svg
                width="50"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#23ce6b"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <title>Folder</title>
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
              </svg>
              <div className="project-links">
                <a
                  href="https://github.com/CodeVinayak/Jupyter-Notebook/tree/main/Credit%20Risk%20Analysis"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={githubIcon} alt="Visit site" />
                </a>
              </div>
            </header>
            <div className="body">
              <h3>Credit Risk Analysis Project</h3>
              <p>
                Developed a highly accurate credit risk classification model
                using XGBoost, achieving 100% precision and recall. Implemented
                rigorous data preprocessing, feature engineering, and
                hyperparameter tuning for imbalanced credit risk data.
              </p>
            </div>
            <footer>
              <ul className="tech-list">
                <li>XGBoost</li>
                <li>Pandas</li>
                <li>Matplotlib</li>
              </ul>
            </footer>
          </div>
        </ScrollAnimation> */}
      </div>
    </div>
  );
}

export default Project;