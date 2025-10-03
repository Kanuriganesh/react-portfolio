import React from 'react'
import styles from "./Hero.module.css"
const Hero = () => {
    return (
        <section className={styles.container}>
            <div className={styles.content}>
                <h1 className={styles.title}>Hi, I'm Ganesh</h1>
                <p className={styles.description}>
                    I’m a full-stack developer with 5 years
                    of experience using React and NodeJS.
                    Reach out if you’d like to learn more!
                </p>
                <a className={styles.contactBtn} href='mailto:kanuriganesh05@gmail.com'>Contact Me</a>
            </div>
            <img className={styles.heroImg} alt="Hero image of me" src="assets/hero/heroImage.png" />
            <div className={styles.topBlur} />
            <div className={styles.bottomBlur} />
        </section>
    )
}
export default Hero