import React from 'react'
import style from "./About.module.css"
const About = () => {
    return (
        <section  className={style.container} id="about">
            <h2 className={style.title}>About</h2>
            <div className={style.content}>
                <img className={style.aboutImage} src="assets/about/aboutImage.png" alt="Me sitting with a laptop" />
                <ul className={style.aboutItems}>
                    <li className={style.aboutItem}><img src={"assets/about/cursorIcon.png"} alt="Cursor icon" />
                        <div className={style.aboutItemText}>
                            <h3>Frontend Developer</h3>
                            <p>I'm a frontend developer with experience in building responsive and optimized sites</p>
                        </div>
                    </li>
                    <li className={style.aboutItem}><img src={"assets/about/serverIcon.png"} alt="Cursor icon" />
                        <div className={style.aboutItemText}>
                            <h3>Backend  Developer</h3>
                            <p>I have experience developing fast and optimized backedn system and apis</p>
                        </div>
                    </li>
                    <li className={style.aboutItem}><img src={"assets/about/uiIcon.png"} alt="Cursor icon" />
                        <div className={style.aboutItemText}>
                            <h3>Testing</h3>
                            <p>I have experience on Testing also</p>
                        </div>
                    </li>
                </ul>
            </div>
        </section>
    )
}
export default About