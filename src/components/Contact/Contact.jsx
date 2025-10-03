import React from 'react'
import styles from "./Contact.module.css"
const Contact = () => {
  return (
      <footer id="contact" className={styles.container}>
         <div className={styles.text}>
            <h2>Contact</h2>
            <p>Fell free to reach out!</p>
         </div> 
         <ul className={styles.links}>
             <li className={styles.link}>
                 <img src="/assets/contact/emailIcon.png" alt="Email icon"/>
                 <a href="mailto:kanuriganesh05@gmail.com">kanuriganesh05@gmail.com</a>
             </li>
             <li className={styles.link}>
                 <img src="/assets/contact/linkedinIcon.png" alt="linkedin icon"/>
                 <a href="https://www.linkedin.com/in/kanuri-ganesh-833766246/">linkedin.com/kanuriganesh</a>
             </li>
              <li className={styles.link}>
                 <img src="/assets/contact/githubIcon.png" alt="linkedin icon"/>
                 <a href="https://github.com/Kanuriganesh">github.com/Kanuriganesh</a>
             </li>
         </ul>
      </footer>
  )
}
export default Contact