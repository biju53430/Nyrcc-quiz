'use client';

import React, { useEffect } from 'react';
import styles from './home.module.css';

export default function QuizHomePage() {
  useEffect(() => {
    import('bootstrap/dist/js/bootstrap.bundle.min.js');
  }, []);

  const rounds = [
  {
    num: "01",
    title: "HISTORY",
    desc: "Written screening round testing General Knowledge, Red Cross history, and current affairs.",
    logo: "https://commons.wikimedia.org/wiki/File:Flag_of_the_Red_Cross.svg", //
  },
  {
    num: "02",
    title: "Visual & Audio Decode",
    desc: "Identify historic moments, scientific breakthroughs, and audio clues before time runs out.",
    logo: "https://commons.wikimedia.org/wiki/File:Audioplay_icon.svg", //
  },
  {
    num: "03",
    title: "Blood Related",
    desc: "Questions on Red Cross principles, history, humanitarian missions, and emblem rules.",
    logo: "https://commons.wikimedia.org/wiki/File:Flag_of_the_Red_Cross.svg", //
  },
  {
    num: "04",
    title: "Geography",
    desc: "Countries, capitals, rivers, mountains, borders, and world map challenges.",
    logo: "https://commons.wikimedia.org/wiki/File:Globe_icon.svg", //
  },
  {
    num: "05",
    title: "Science and Technology",
    desc: "Physics, chemistry, biology, inventions, space exploration, and modern tech.",
    logo: "https://commons.wikimedia.org/wiki/File:Atom_symbol.svg", //
  },
  {
    num: "06",
    title: "Games & Sports",
    desc: "Tournaments, athletes, records, rules, and iconic sporting moments.",
    logo: "https://commons.wikimedia.org/wiki/File:Trophy.svg", //
  },
  {
    num: "07",
    title: "Religious & Culture",
    desc: "World religions, festivals, heritage sites, traditions, and cultural landmarks.",
    logo: "https://commons.wikimedia.org/wiki/File:Place_of_Worship.png", //
  },
  {
    num: "08",
    title: "IQ & Maths",
    desc: "General knowledge trivia, famous firsts, records, and mind-bending facts.",
    logo: "https://commons.wikimedia.org/wiki/File:Light_Bulb_Icon.svg", //
  },
  {
    num: "09",
    title: "Current Affairs",
    desc: "Recent global and national news, summits, awards, and major events.",
    logo: "https://commons.wikimedia.org/wiki/File:News_Paper_Flat_Icon.svg", //
  },
  {
    num: "10",
    title: "Gambling",
    desc: "Risk-and-reward or probability/chance-based round where teams wager points.",
    logo: "https://commons.wikimedia.org/wiki/File:2-Dice-Icon.svg", //
  },
  {
    num: "11",
    title: "Rapid Fire",
    desc: "Fast-paced quick-answer round against the clock with high point potential.",
    logo: "https://commons.wikimedia.org/wiki/File:Stopwatch.svg", //
  },
  {
    num: "12",
    title: "Acting / Mimicry",
    desc: "Act out or mimic clues, characters, or scenarios without speaking so teammates can guess.",
    logo: "https://commons.wikimedia.org/wiki/File:Theatre_Masks_SVG.svg", //
  },
  {
    num: "13",
    title: "literature & Art",
    desc: "Act out or mimic clues, characters, or scenarios without speaking so teammates can guess.",
    logo: "https://commons.wikimedia.org/wiki/File:Theatre_Masks_SVG.svg", //
  },
   {
    num: "14",
    title: "Riddle",
    desc: "puzzling question, statement, or verse phrased cleverly or metaphorically so that the answer requires lateral thinking, wordplay, or observation rather than literal reading.",
    logo: "https://commons.wikimedia.org/wiki/File:Theatre_Masks_SVG.svg", //
  },
];

  return (
    <div className={styles.pageWrapper}>
      {/* Navigation Bar */}
      <nav className={`navbar navbar-expand-lg navbar-dark sticky-top ${styles.navbarCustom}`}>
        <div className="container" id='nav'>
          <a className="navbar-brand d-flex align-items-center gap-2" href="#">
            <div className={styles.logoFrame}>
              <img
                src="/image/logo.png"
                alt="NYRCC Logo"
                className={styles.logoImg}
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
            <div className="d-flex flex-column">
              <span className={styles.brandTitle}>NYRCC AROMA</span>
              <span className={styles.brandSubtitle}>QUIZ ARENA</span>
            </div>
          </a>

          <button
            className="navbar-toggler border-0"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
            <ul className="navbar-nav align-items-lg-center gap-lg-3 mt-3 mt-lg-0">
               
              <li className="nav-item">
                <a className="nav-link text-light fw-medium" href="#rounds">
                  
                </a>
              </li>
             
            
              <li className="nav-item ms-lg-2">
                <a href="/Quiz" className={`btn ${styles.btnCrimson} px-4 py-2`}>
                   QUESTIONS
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className={styles.heroSection}>
        <div className={styles.heroGlow}></div>
        <div className="container position-relative py-5">
          <div className="row align-items-center py-4">
            <div className="col-lg-7 text-center text-lg-start">
              <div className={styles.badgePill}>
                <span className={styles.pulseDot}></span> NYRCC PRESENTS
              </div>
              <h1 className={styles.heroTitle}>
                WELLCOME TO <span className={styles.textCrimson}>QUIZ</span>
                <br />
                COMPETITION
              </h1>
              <p className={styles.heroDesc}>
                Step into the ultimate battle of wits, speed, and knowledge. Form your squad,
                conquer every elimination stage, and claim the NYRCC Quiz Championship.
              </p>

              <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center justify-content-lg-start mt-4">
                <a href="#register" className={`btn btn-lg ${styles.btnCrimson}`}>
                 READY?
                </a>
                <a href="/Quiz" className={`btn btn-lg ${styles.btnOutlineCrimson}`}>
                  ENTER COMPETITION
                </a>
              </div>

              {/* Quick Stats */}
              <div className={`row g-3 mt-5 pt-3 border-top ${styles.borderCrimsonDim}`}>
                
                <div className="col-4">
                  <h3 className="fw-bold text-white mb-0">4 / Team</h3>
                  <small className="text-secondary text-uppercase">Squad Size</small>
                </div>
                <div className="col-4">
                  <h3 className={`fw-bold mb-0 ${styles.textCrimson}`}>LIVE</h3>
                  <small className="text-secondary text-uppercase">Host-Controlled Mode</small>
                </div>
              </div>
            </div>

            {/* Right Column: Emblem Showcase Card */}
            <div className="col-lg-5 mt-5 mt-lg-0">
              <div className={styles.emblemCard}>
                <div className={styles.emblemCircle}>
                  <img
                    src="/image/logo.png"
                    alt="NYRCC Emblem"
                    className={styles.heroLogoImg}
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
                <h4 className="text-white fw-bold mt-4 mb-1">NYRCC QUIZ CHAMPIONSHIP</h4>
                <p className="text-secondary small mb-4">Organized by NYRCC</p>
                <div className={styles.eventMetaBox}>
                  <div className="d-flex justify-content-between py-2 border-bottom border-secondary border-opacity-25">
                    <span className="text-secondary">Format</span>
                    <span className="text-white fw-semibold">Host-Controlled Mode</span>
                  </div>
                  <div className="d-flex justify-content-between py-2 border-bottom border-secondary border-opacity-25">
                    <span className="text-secondary">Eligibility</span>
                    <span className="text-white fw-semibold">CALSS-11 STUDENTS</span>
                  </div>
                  <div className="d-flex justify-content-between pt-2">
                    <span className="text-secondary">ROUND</span>
                    <span className={`fw-bold ${styles.textCrimson}`}>FINAL</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Competition Rounds Section */}
      <section id="rounds" className="py-5">
        <div className="container py-4">
          <div className="text-center mb-5">
            <span className={styles.sectionTag}>Quiz </span>
            <h2 className="display-6 fw-bold text-white mt-2">Question category</h2>
          </div>

          <div className="row g-4">
            {rounds.map((round) => (
              <div key={round.num} className="col-md-6 col-lg-3">
                <div className={styles.stageCard}>
                  <span className={styles.stageNumber}>{round.num}</span>
                  <h5 className="text-white fw-bold mt-3">{round.title}</h5>
                  <p className="text-secondary small mb-0 mt-2">{round.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    
     

      {/* Call to Action Banner */}
      <section id="register" className="py-5">
        <div className="container">
          <div className={styles.ctaBanner}>
            <div className="row align-items-center">
              <div className="col-lg-8 text-center text-lg-start">
                <h2 className="fw-bold text-white mb-2">Ready to prove your team?</h2>
                <p className="text-light opacity-75 mb-lg-0">
                  Set your position and be ready for our AROMA QUIZ COMPETITION.
                </p>
              </div>
              <div className="col-lg-4 text-center text-lg-end mt-4 mt-lg-0">
                <a href="/Quiz" className={`btn btn-lg ${styles.btnWhite} px-4 fw-bold`}>
                  lET'S GOOO →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-4 border-top ${styles.borderCrimsonDim}`}>
        <div className="container d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2">
          <div className="d-flex align-items-center gap-2">
            <img
              src="/nyrcc-logo.png"
              alt="NYRCC"
              width="28"
              height="28"
              className="rounded-circle"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <span className="text-secondary small">
              ©2026  NYRCC Quiz Competition. All rights reserved.
            </span>
          </div>
          <span className="text-secondary small">Humanity • Knowledge • Excellence</span>
        </div>
      </footer>
    </div>
  );
}