'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './quiz.module.css';

const TARGET_SECONDS = 60;

const WAGER_TIERS = [
  {
    id: 'DIAMOND',
    label: 'DIAMOND',
    points: 30,
    gainText: '+30 PTS',
    lossText: '-30 PTS',
    accent: '#38bdf8',
    bg: 'linear-gradient(145deg, rgba(14, 116, 144, 0.34), rgba(15, 23, 42, 0.95))',
    border: 'rgba(56, 189, 248, 0.55)',
    glow: '0 14px 30px rgba(56, 189, 248, 0.25)',
    icon: '💎',
  },
  {
    id: 'GOLD',
    label: 'GOLD',
    points: 20,
    gainText: '+20 PTS',
    lossText: '-20 PTS',
    accent: '#facc15',
    bg: 'linear-gradient(145deg, rgba(161, 98, 7, 0.34), rgba(15, 23, 42, 0.95))',
    border: 'rgba(250, 204, 21, 0.55)',
    glow: '0 14px 30px rgba(250, 204, 21, 0.22)',
    icon: '🥇',
  },
  {
    id: 'SILVER',
    label: 'SILVER',
    points: 10,
    gainText: '+10 PTS',
    lossText: '-10 PTS',
    accent: '#cbd5e1',
    bg: 'linear-gradient(145deg, rgba(71, 85, 105, 0.36), rgba(15, 23, 42, 0.95))',
    border: 'rgba(203, 213, 225, 0.5)',
    glow: '0 14px 30px rgba(203, 213, 225, 0.18)',
    icon: '🥈',
  },
];

// Big Timer component shown for all categories inside the open question modal
function QuestionTimer() {
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    if (elapsedSeconds >= TARGET_SECONDS) {
      setIsRunning(false);
      setIsCompleted(true);
      return;
    }

    const interval = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, elapsedSeconds]);

  const handleStart = () => {
    if (elapsedSeconds >= TARGET_SECONDS) {
      setElapsedSeconds(0);
      setIsCompleted(false);
    }
    setIsRunning(true);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setIsCompleted(false);
    setElapsedSeconds(0);
  };

  const minutes = String(Math.floor(elapsedSeconds / 60)).padStart(2, '0');
  const seconds = String(elapsedSeconds % 60).padStart(2, '0');
  const progressPercent = (elapsedSeconds / TARGET_SECONDS) * 100;

  return (
    <div
      className="p-4 mb-4 rounded-4 text-start"
      style={{
        background: 'rgba(15, 23, 42, 0.85)',
        border: `2px solid ${
          isCompleted
            ? 'rgba(34, 197, 94, 0.7)'
            : isRunning
            ? 'rgba(239, 68, 68, 0.75)'
            : 'rgba(255, 255, 255, 0.16)'
        }`,
      }}
    >
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
        <div>
          <div
            className="small text-uppercase fw-bold"
            style={{ letterSpacing: '1.5px', color: '#94a3b8' }}
          >
            {isCompleted
              ? '1 Minute Reached (01:00)'
              : isRunning
              ? 'Timer Running (Max 01:00)'
              : 'Ready — Press Start Timer'}
          </div>
          <div
            className="fw-bold text-white"
            style={{
              fontFamily: '"Courier New", Courier, monospace',
              fontSize: 'clamp(2.75rem, 6vw, 4.25rem)',
              lineHeight: 1.05,
            }}
          >
            {minutes}:{seconds}
          </div>
        </div>

        <div className="d-flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleStart}
            disabled={isRunning}
            className="btn btn-md btn-success fw-bold px-4 py-2"
          >
            {isCompleted
              ? '↻ Start Again'
              : isRunning
              ? '⏱ Running...'
              : '▶ Start Timer'}
          </button>

          <button
            type="button"
            onClick={handlePause}
            disabled={!isRunning}
            className="btn btn-md btn-outline-light fw-bold px-3 py-2"
          >
            Pause
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="btn btn-md btn-outline-secondary text-light border-secondary fw-bold px-3 py-2"
          >
            Reset
          </button>
        </div>
      </div>

      <div
        className="progress mt-3"
        style={{ height: '10px', backgroundColor: 'rgba(255,255,255,0.12)' }}
      >
        <div
          className={`progress-bar ${isCompleted ? 'bg-success' : 'bg-danger'}`}
          role="progressbar"
          style={{ width: `${progressPercent}%` }}
          aria-valuenow={elapsedSeconds}
          aria-valuemin="0"
          aria-valuemax={TARGET_SECONDS}
        />
      </div>
    </div>
  );
}

// 14-Category Direct Question & Answer Bank (No Multiple Choice Options)
const QUIZ_DATA = {
  Redcross: [
    {
      id: 1,
      question: 'Which country won the first-ever FIFA World Cup held in 1930?',
      answer: 'Uruguay',
      explanation: 'Uruguay defeated Argentina 4–2 in the 1930 final in Montevideo.',
    },
    {
      id: 2,
      question: 'How many players are on the court per team in a standard volleyball match?',
      answer: '6 players',
      explanation: 'Each team fields 6 active players on the court.',
    },
    {
      id: 3,
      question: 'Who holds the record for the fastest century in One Day International (ODI) cricket?',
      answer: 'AB de Villiers (31 balls)',
      explanation: 'Scored against West Indies in 2015.',
    },
    {
      id: 4,
      question: 'In which sport is the term "Love" used to represent a score of zero?',
      answer: 'Tennis',
      explanation: 'In tennis scoring, 0 points is announced as "Love".',
    },
    {
      id: 5,
      question: 'Which city hosted the 2024 Summer Olympic Games?',
      answer: 'Paris, France',
    },
    {
      id: 6,
      question: 'What is the national sport of Nepal?',
      answer: 'Volleyball',
      explanation: 'Officially declared the national sport of Nepal in 2017.',
    },
  ],
  History: [
    {
      id: 1,
      question: "Who said 'I am servant of nation'?",
      answer: 'Padma Shamsher',
    },
    {
      id: 2,
      question: 'Who started the system of holidays on Saturdays?',
      answer: 'Bhim Shamsher',
    },
    {
      id: 3,
      question: "Whose subname is 'Doctrine of Man'?",
      answer: 'Aristotle',
    },
    {
      id: 4,
      question: 'Which country does not have a central bank?',
      answer: 'Panama',
    },
    {
      id: 5,
      question: 'When did the famous Russian Revolution occur?',
      answer: '1917 AD',
    },
    {
      id: 6,
      question: 'Who built the Great Wall of China?',
      answer: 'Qin Shi Huang',
    },
    {
      id: 7,
      question: 'Which country was the most powerful country in the 16th century?',
      answer: 'Spain',
    },
    {
      id: 8,
      question: 'During World War II, which country surrendered on 28th September 1943?',
      answer: 'Italy',
    },
    {
      id: 9,
      question: 'Who was the last king of Kathmandu?',
      answer: 'Jaya Prakash Malla',
    },
    {
      id: 10,
      question: 'Who was killed first in Kot Parva?',
      answer: 'Abhiman Singh Rana Magar',
    },
  ],
  Geography: [
    {
      id: 1,
      question: 'How many articles are there in the Constitution of Nepal?',
      answer: '308',
    },
    {
      id: 2,
      question: 'Where is the sign of volcano in Nepal?',
      answer: 'Dullu (Dailekh)',
    },
    {
      id: 3,
      question: 'Which country has more pyramids than Egypt?',
      answer: 'Sudan',
    },
    {
      id: 4,
      question: 'Which country has the most time zones when including its overseas territories?',
      answer: 'France',
    },
    {
      id: 5,
      question: 'Which place of Nepal is called the Switzerland of Nepal?',
      answer: 'Jiri',
    },
    {
      id: 6,
      question: 'Which country is known as the Land of Morning Calm?',
      answer: 'Korea',
    },
    {
      id: 7,
      question: 'Which river flows through the largest number of countries?',
      answer: 'The Danube River',
    },
    {
      id: 8,
      question: 'What is the term given to the combined landmass of Europe and Asia that forms the longest landmass of earth?',
      answer: 'Eurasia',
    },
    {
      id: 9,
      question: 'Which is the only Arabian country with no desert?',
      answer: 'Lebanon',
    },
    {
      id: 10,
      question: 'Which country has two capital?Name them.',
      answer: 'Saudi Arabia, Riyadh & Jeddah',
    },
  ],
  'Science & Technology': [
    {
      id: 1,
      question: 'Which planet has the shortest day in our solar system?',
      answer: 'Jupiter',
    },
    {
      id: 2,
      question: 'What is the heaviest naturally occurring element by atomic number?',
      answer: 'Uranium',
    },
    {
      id: 3,
      question: 'Which human organ can regenerate a significant portion of itself?',
      answer: 'Liver',
    },
    {
      id: 4,
      question: 'Who is known as founder of quantum theory?',
      answer: 'Max Planck',
    },
    {
      id: 5,
      question: 'Who invented battery?',
      answer: 'Alessandro Volta',
    },
    {
      id: 6,
      question: 'Which NASA crewed mission successfully completed a lunar flyby in April 2026, carrying astronauts around the moon for the first time in over 50 years?',
      answer: 'Artemis II',
    },
    {
      id: 7,
      question: 'What is the chemical name of plaster of paris?',
      answer: 'CaSO4 · 1/2 H2O',
    },
    {
      id: 8,
      question: 'Which scientist is known as the "wizard of Menlo Park" and held over 1093 U.S patents including the...',
      answer: 'Thomas Alva Edison',
    },
    {
      id: 9,
      question: 'What is the symbol of antimony?',
      answer: 'Sb',
    },
    {
      id: 10,
      question: 'Who is profounder of law of nuclear fission, atomic bomb?',
      answer: 'Otto Hahn',
    },
  ],
  'Sports & Games': [
    {
      id: 1,
      question: 'Which is the national card game of USA?',
      answer: 'Poker',
    },
    {
      id: 2,
      question: 'Which country started Golf?',
      answer: 'Scotland',
    },
    {
      id: 3,
      question: 'To which sports the word "Bulls eyes" is related?',
      answer: 'Shooting',
    },
    {
      id: 4,
      question: 'What is the number of players (each side) in kho-kho?',
      answer: '9',
    },
    {
      id: 5,
      question: "Which golfer is nicknamed 'The Golden Bear'?",
      answer: 'Jack Nicklaus',
    },
    {
      id: 6,
      question: "In which sport is the term 'Love' used to denote a score of zero?",
      answer: 'Tennis or Badminton',
    },
    {
      id: 7,
      question: 'What is the name of Trophy awarded to the winner of Test cricket series played between Australia and England?',
      answer: 'The Ashes',
    },
    {
      id: 8,
      question: 'Who became the first Nepali cricketer to score a century in T20 cricket?',
      answer: 'Paras Khadka',
    },
    {
      id: 9,
      question: 'Which country won the FIFA Fair Play Trophy at 2026 World Cup?',
      answer: 'Netherlands',
    },
    {
      id: 10,
      question: 'Who was named the Player of Match in NPL 2026 in final?',
      answer: 'George Munsey',
    },
  ],
  'Religious & Culture': [
    {
      id: 1,
      question: 'What is the symbolic meaning of Brihaspati?',
      answer: 'Wise',
    },
    {
      id: 2,
      question: 'Who wrote the puranas?',
      answer: 'Parasar',
    },
    {
      id: 3,
      question: 'Who is called eighth incarnation of Vishnu in Hinduism?',
      answer: 'Krishna',
    },
    {
      id: 4,
      question: 'Which palestine ruler killed jesus christ?',
      answer: 'Herod',
    },
    {
      id: 5,
      question: 'Shinto is the indigenous spiritual tradition of which country?',
      answer: 'Japan',
    },
    {
      id: 6,
      question: 'What is the traditional Japanese art of paper folding called?',
      answer: 'Origami',
    },
    {
      id: 7,
      question: 'Who tried to kill Gautam Buddha?',
      answer: 'Devadatta',
    },
    {
      id: 8,
      question: 'What is called Veda of Kirants?',
      answer: 'Mundhum',
    },
    {
      id: 9,
      question: "Which caste's Ghatu nach is related to?",
      answer: 'Gurung',
    },
    {
      id: 10,
      question: 'What is called the chakra of lord Bishnu?',
      answer: 'Sudarshan',
    },
  ],
  'literature & Art': [
    {
      id: 1,
      question: 'Who is the writer of Badhu shiksha?',
      answer: 'Bhanu Bhakta Acharya',
    },
    {
      id: 2,
      question: 'Who wrote the History of Nepal?',
      answer: 'Daniel Wright',
    },
    {
      id: 3,
      question: 'Which is the oldest language of the world?',
      answer: 'Sanskrit',
    },
    {
      id: 4,
      question: "From which country the use of '0' zero number was started?",
      answer: 'India',
    },
    {
      id: 5,
      question: "Who wrote the book 'As you like it'?",
      answer: 'Shakespeare',
    },
    {
      id: 6,
      question: "Who is the writer of 'Ma' book?",
      answer: 'Bal Krishna Sama',
    },
    {
      id: 7,
      question: 'Who is the famous poet of Hindi language?',
      answer: 'Tulasi Das',
    },
    {
      id: 8,
      question: "Who said 'I am the revolution'?",
      answer: 'Napoleon Bonaparte',
    },
    {
      id: 9,
      question: 'Who said the famous phrases "Aim should be to fly upto the moon"?',
      answer: 'Laxmi Prasad Devkota',
    },
    {
      id: 10,
      question: "Which 81-year old British author became the oldest winner in history and the 1st science-fiction writer to win 2026 Booker prize for his novel 'The End of Everything'?",
      answer: 'M. John Harrison',
    },
  ],
  'IQ & Maths': [
    {
      id: 1,
      question: 'Which creatures can sleep for three years without eating?',
      answer: 'Snail',
    },
    {
      id: 2,
      question: 'Find the missing number in the series: 2, 6, 12, 20, 30, ?',
      answer: '42 (1x2, 2x3, 3x4)',
    },
    {
      id: 3,
      question: 'What is the next number in the sequence: 1, 1, 2, 3, 5, 8, 13, ?',
      answer: '21',
    },
    {
      id: 4,
      question: 'If 3+5=16, 4+7=30 and 2+9=20, then what is 6+4=?',
      answer: '26',
    },
    {
      id: 5,
      question: 'You are running a race and you overtake the person in 2nd place. What position are you in now?',
      answer: '2nd place',
    },
    {
      id: 6,
      question: 'Which is longest living bird in the world?',
      answer: 'Parrot',
    },
    {
      id: 7,
      question: 'A farmer has 17 sheep, and all but 9 dies. How many sheep are left alive?',
      answer: '9 sheep',
    },
    {
      id: 8,
      question: 'Which month of the year has 28 days?',
      answer: 'All 12 months',
    },
    {
      id: 9,
      question: 'If today is Tuesday, what day of the week will it be after 64 days?',
      answer: 'Wednesday (64 / 7 = 9)',
    },
    {
      id: 10,
      question: 'A man walks 5km south, turns left and walks 3km, then turns left again and walks 5km. Which direction is he facing now and how far is he from his starting point?',
      answer: 'North, 3km East',
    },
  ],
  'Audio & Visual': [
   
    {
      id: 1,
      question: 'Identify the speaker in this 10-second speech clip.',
      imageUrl: '',
      audioUrl: '/audio/q1-hitler-speech.mp3', // Add 10s speech clip
      videoUrl: '',
      answer: 'Adolf Hitler',
    },
    {
      id: 2,
      question: 'Identify the national anthem of which country is being played.',
      imageUrl: '',
      audioUrl: '/audio/q2-japan-anthem.mp3', // Japanese national anthem audio
      videoUrl: '',
      answer: 'Japan',
    },
    {
      id: 3,
      question: 'Identify the traditional musical instrument being played.',
      imageUrl: '',
      audioUrl: '/audio/q3-sarangi.mp3', // Sarangi audio clip
      videoUrl: '',
      answer: 'Sarangi',
    },
    {
      id: 4,
      question: 'Name the singer of this song ("बातुलो जुन" / Batulo Jun).',
      imageUrl: '',
      audioUrl: '/audio/q4-batulo-jun.mp3', // Song clip
      videoUrl: '',
      answer: 'Bhuwan KC, S.D. Yogi & Sonu Sunar',
    },
    {
      id: 5,
      question: 'Identify the well-known sports presenters of NPL 2026 shown in this video.',
      imageUrl: '',
      audioUrl: '',
      videoUrl: '/video/q5-npl-presenters.mp4', // Video clip
      answer: 'Yesha Sagar & Andrew Leonard',
    },
    {
      id: 6,
      question: 'Name this world-famous cricket venue.',
      imageUrl: '/images/q6-lords.jpg', // Photo clue
      audioUrl: '',
      videoUrl: '',
      answer: "Lord's Cricket Ground",
    },
    {
      id: 7,
      question: 'Identify this personality, who was appointed as the 34th IGP of Nepal.',
      imageUrl: '/images/q7-igp-nepal.jpg', // Photo clue
      audioUrl: '',
      videoUrl: '',
      answer: 'Dr. Manoj Kumar KC',
    },
    {
      id: 8,
      question: 'Who is this historical figure?',
      imageUrl: '/images/q8-mlk.jpg', // Photo clue
      audioUrl: '',
      videoUrl: '',
      answer: 'Martin Luther King Jr.',
    },
    {
      id: 9,
      question:
        "Shown in this recent wedding video is Nepal's Home Minister Sudan Gurung. In which village and district of Nepal did this traditional Gurung wedding ceremony take place?",
      imageUrl: '',
      audioUrl: '',
      videoUrl: '/video/q9-gurung-wedding.mp4', // Video clue
      answer: 'Laprak, Gorkha (Pusudanda)',
    },
    {
      id: 10,
      question: 'Identify which country this flag belongs to.',
      imageUrl: '/images/q10-vatican-flag.jpg', // Flag photo clue
      audioUrl: '',
      videoUrl: '',
      answer: 'Vatican City',
    },
  ],
  
  'Current Affairs': [
    {
      id: 1,
      question: 'Which country topped the medal tally at 2026 Asian Games hosted in Aichi-Nagoya, Japan?',
      answer: 'China',
    },
    {
      id: 2,
      question: "Who became the youngest Formula 1 world driver's champion in history in 2026 at age of 20?",
      answer: 'Kimi Antonelli (Mercedes)',
    },
    {
      id: 3,
      question: "On which exact date did Prime Minister Balendra Shah deliver Nepal's national statement at the 81st UN General Assembly in New York?",
      answer: 'Sept 24, 2026',
    },
    {
      id: 4,
      question: 'How many total fours were hit across the entire NPL 2026 season?',
      answer: '569 fours',
    },
    {
      id: 5,
      question: 'On which dates were the 2026 United States midterm elections held & who won the control of both the US Senate & House of Representatives?',
      answer: 'November 3, 2026. The Democratic Party.',
    },
    {
      id: 6,
      question: 'Which nation won the 2026 Davis Cup?',
      answer: 'Italy',
    },
    {
      id: 7,
      question: 'Which club defend its UEFA Champion League crown in May 2026?',
      answer: 'PSG',
    },
    {
      id: 8,
      question: 'Which film directed by Paul Thomas Anderson won Best Picture at the 98th Academy Awards?',
      answer: 'One Battle After Another',
    },
    {
      id: 9,
      question: 'Which 2026 Nepali blockbuster, directed by Dr. Kapil Rizal, crossed Rs. 26 crore at the domestic box office to become the second-highest grossing Nepali film of all time?',
      answer: 'Gauthali',
    },
    {
      id: 10,
      question: 'On which exact date did legendary investor Warren Buffett pass away?',
      answer: 'December 1, 2026',
    },
  ],
  Gambling: [
    {
      id: 1,
      question: "What is capital city of Malta?",
      answer: "Valletta",
      status: "verified",
    },
    {
      id: 2,
      question: "Where is Hyatung falls located?",
      answer: "Tehrathum district",
      status: "verified",
    },
    {
      id: 3,
      question:
        "How many total seats did the Nepali Congress and CPN (UML) win respectively in the 2026 House of Representatives election?",
      writtenAnswer: "Nepal Congress 18 / CPN UML 9 seats",
      answer: "Nepali Congress: 38 seats, CPN (UML): 25 seats",
      status: "updated",
      note: "In the March 2026 general election, Nepali Congress won 38 seats and CPN (UML) won 25 seats.",
    },
    {
      id: 4,
      question: "Who is the Executive Chairman of FIFA?",
      writtenAnswer: "Joseph Blatter",
      answer: "Gianni Infantino (FIFA President)",
      status: "updated",
      note: "FIFA's head is titled President (currently Gianni Infantino), rather than Executive Chairman.",
    },
    {
      id: 5,
      question:
        "In Nepal's 2026 House of Representative general election who secured the highest number of individual votes nationwide, and from which constituency?",
      answer: "Balendra Shah (Balen Shah), Jhapa-5",
      status: "verified",
    },
    {
      id: 6,
      question:
        "The capital city of US was shifted to Washington DC in 1800. What was its capital from 1790 to 1800?",
      answer: "Philadelphia",
      status: "verified",
    },
    {
      id: 7,
      question: "Where is the main settlement of Raji people in Nepal?",
      writtenAnswer: "Dang",
      answer: "Surkhet and Kailali (also Bardiya)",
      status: "updated",
      note: "Main Raji settlements in Nepal are concentrated in Surkhet and Kailali (with notable presence in Bardiya).",
    },
    {
      id: 8,
      question: "Whose son was Jayasthiti Malla?",
      writtenAnswer: "Ashok Malla",
      answer: "Debated / obscure (some scholars link him to an obscure figure named Ashoka Malla)",
      status: "reviewed",
      note: "Some scholarly sources mention an obscure Ashoka Malla, while his exact parentage remains historically debated/unclear.",
    },
    {
      id: 9,
      question: "What is height of Manaslu?",
      answer: "8,163 m",
      status: "verified",
    },
    {
      id: 10,
      question: "Which country is known as land of golden fleece?",
      answer: "Australia",
      status: "verified",
    },
  ],
  'Rapid fire': [
    {
      id: 1,
      question: 'What does "CPR" stand for in emergency medical response?',
      answer: 'Cardiopulmonary Resuscitation',
    },
    {
      id: 2,
      question: 'Which vitamin is primarily produced when human skin is exposed to sunlight?',
      answer: 'Vitamin D',
    },
    {
      id: 3,
      question: 'What is the normal resting human heart rate range for adults?',
      answer: '60 to 100 beats per minute',
    },
    {
      id: 4,
      question: 'What should you apply to a minor thermal burn first: ice or cool running water?',
      answer: 'Cool running water',
      explanation: 'Ice can cause further tissue damage to burned skin.',
    },
  ],
  'Acting/mimicry': [
    {
      id: 1,
      question: 'Which organization awards the Nobel Peace Prize?',
      answer: 'The Norwegian Nobel Committee',
    },
    {
      id: 2,
      question: 'Which country is the largest producer of coffee in the world?',
      answer: 'Brazil',
    },
    {
      id: 3,
      question: 'What currency is used across most member countries of the Eurozone?',
      answer: 'The Euro (€)',
    },
    {
      id: 4,
      question: 'Which ocean is the deepest on Earth?',
      answer: 'The Pacific Ocean',
    },
  ],
  Riddle: [
    {
      id: 1,
      question: 'खोँदा उठ्छ, नकोप्दा सुत्छ।',
      answer: 'तेल पेल्ने कोल',
    },
    {
      id: 2,
      question: 'कालो कुकुर वनमा सुत्ने, हिर्काउँदाखेरि भुक्दै उठ्ने।',
      answer: 'बन्दुक',
    },
    {
      id: 3,
      question: 'काली बुढी चुउरी परी।',
      answer: 'मरीच',
    },
    {
      id: 4,
      question: 'पैसा तिर्न जान्या छैन कुखुरो खान्छु।',
      answer: 'राई',
    },
    {
      id: 5,
      question: 'पूरै पढ्दा एउटा जिल्ला बिचको झिक्दा अर्को जिल्ला।',
      answer: 'बाजुरा',
    },
    {
      id: 6,
      question: 'खस्रो भ्यागुताको भुँडी नै मिठो।',
      answer: 'रुख कटहर',
    },
    {
      id: 7,
      question: 'स्याउँ स्याउँ चल्ला बाह्र गाउँ हल्ला।',
      answer: 'मौरी',
    },
    {
      id: 8,
      question: 'हात मेरा माथि छन्, खुट्टाबाट पानी खान्छु।',
      answer: 'रुख',
    },
    {
      id: 9,
      question: 'हाँस्दै पनि छ अनि रुँदै पनि छ।',
      answer: 'घामपानी',
    },
    {
      id: 10,
      question: 'कालो ओडारमा रातो पुलिस तितो मिठो नभुलिस।।',
      answer: 'जिब्रो',
    },
  ],
};

export default function QuizArenaPage() {
  const categories = Object.keys(QUIZ_DATA);

  const [selectedCategory, setSelectedCategory] = useState(categories[0]);
  const [activeQuestion, setActiveQuestion] = useState(null);
  const [showAnswer, setShowAnswer] = useState(false);

  // Gambling-only pre-question tier selection step ('DIAMOND' | 'GOLD' | 'SILVER' | null)
  const [selectedWager, setSelectedWager] = useState(null);
  const [isWagerConfirmed, setIsWagerConfirmed] = useState(false);
  const [lastWagerDelta, setLastWagerDelta] = useState(null);

  // Track completed questions: { "Sports-1": "correct" | "incorrect" }
  const [completedMap, setCompletedMap] = useState({});

  // Big Result Pop-Up State: null | 'correct' | 'incorrect'
  const [resultPopup, setResultPopup] = useState(null);

  const isGamblingCategory = selectedCategory === 'Gambling';
  const activeTier = WAGER_TIERS.find((t) => t.id === selectedWager) || null;
  const currentQuestions = QUIZ_DATA[selectedCategory] || [];

  const handleSelectCategory = (cat) => {
    setSelectedCategory(cat);
    setSelectedWager(null);
    setIsWagerConfirmed(false);
  };

  const handleOpenQuestion = (q) => {
    setActiveQuestion(q);
    setShowAnswer(false);
    setResultPopup(null);
    setLastWagerDelta(null);

    if (selectedCategory === 'Gambling') {
      // Ask candidate/host to select DIAMOND / GOLD / SILVER before showing the question
      setSelectedWager(null);
      setIsWagerConfirmed(false);
    } else {
      setSelectedWager(null);
      setIsWagerConfirmed(true);
    }
  };

  const handlePickWagerAndReveal = (tierId) => {
    setSelectedWager(tierId);
    setIsWagerConfirmed(true);
  };

  const handleChangeWager = () => {
    setIsWagerConfirmed(false);
    setShowAnswer(false);
  };

  const handleCloseQuestionModal = () => {
    setActiveQuestion(null);
    setShowAnswer(false);
    setSelectedWager(null);
    setIsWagerConfirmed(false);
  };

  const handleMarkResult = (status) => {
    if (!activeQuestion) return;
    const key = `${selectedCategory}-${activeQuestion.id}`;
    setCompletedMap((prev) => ({
      ...prev,
      [key]: status,
    }));

    if (isGamblingCategory && activeTier) {
      setLastWagerDelta(status === 'correct' ? activeTier.points : -activeTier.points);
    } else {
      setLastWagerDelta(null);
    }

    setResultPopup(status);
  };

  const handleCloseResultPopup = () => {
    setResultPopup(null);
  };

  const handleBackToBoard = () => {
    setResultPopup(null);
    setActiveQuestion(null);
    setShowAnswer(false);
    setSelectedWager(null);
    setIsWagerConfirmed(false);
    setLastWagerDelta(null);
  };

  const handleResetBoard = () => {
    setCompletedMap({});
    setActiveQuestion(null);
    setResultPopup(null);
    setSelectedWager(null);
    setIsWagerConfirmed(false);
    setLastWagerDelta(null);
  };

  return (
    <div className={styles.pageWrapper}>
      {/* Top Navbar */}
      <nav className={`navbar navbar-dark sticky-top ${styles.navbarCustom}`}>
        <div className="container d-flex justify-content-between align-items-center">
          <Link href="/" className="navbar-brand d-flex align-items-center gap-2 text-decoration-none">
            <div className={styles.logoFrame}>
              <img
                src="/image/logo.png"
                alt="NYRCC"
                className={styles.logoImg}
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
            <div>
              <span className={styles.brandTitle}>NYRCC</span>
              <span
                className="d-block small text-danger fw-bold"
                style={{ letterSpacing: '1.5px', fontSize: '0.68rem' }}
              >
                HOST CONTROL BOARD
              </span>
            </div>
          </Link>

          <div className="d-flex align-items-center gap-2">
            <button onClick={handleResetBoard} className={`btn btn-sm ${styles.btnOutlineCrimson}`}>
              Reset Board
            </button>
            <Link href="/" className={`btn btn-sm ${styles.btnCrimson}`}>
              ← Home
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container py-5">
        {/* Header & Category Tabs */}
        <div className="text-center mb-5">
          <span className={styles.sectionTag}>
            {categories.length} CATEGORIES • SELECT CATEGORY &amp; NUMBER
          </span>
          <h1 className="display-5 fw-bold text-white mt-2">Quiz Question Board</h1>
          <p className="text-secondary">
            Choose a category below, then let the candidate pick a hidden question number.
          </p>

          {/* Category Selector Buttons */}
          <div className="d-flex flex-wrap justify-content-center gap-2 gap-md-3 mt-4">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => handleSelectCategory(cat)}
                  className={`btn px-3 py-2 ${
                    isSelected ? styles.categoryBtnActive : styles.categoryBtn
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Question Numbers Grid (1, 2, 3...) */}
        <div className="row g-4 justify-content-center">
          {currentQuestions.map((q) => {
            const key = `${selectedCategory}-${q.id}`;
            const status = completedMap[key];

            return (
              <div key={q.id} className="col-6 col-sm-4 col-md-3 col-lg-2">
                <button
                  onClick={() => handleOpenQuestion(q)}
                  className={`${styles.numberTile} ${
                    status === 'correct'
                      ? styles.tileCorrect
                      : status === 'incorrect'
                      ? styles.tileIncorrect
                      : ''
                  }`}
                >
                  <span className={styles.tileCategoryLabel}>{selectedCategory}</span>
                  <span className={styles.tileNumber}>{q.id}</span>
                  <span className={styles.tileStatus}>
                    {status === 'correct'
                      ? '✓ CORRECT'
                      : status === 'incorrect'
                      ? '✕ INCORRECT'
                      : 'HIDDEN QUESTION'}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </main>

      {/* =========================================================
1. BIG QUESTION POP-UP MODAL (NO OPTIONS - DIRECT Q&A)
         ========================================================= */}
      {activeQuestion && !resultPopup && (
        <div className={styles.modalBackdrop}>
          <div className={styles.questionModal} style={{ maxWidth: '960px', width: '94%' }}>
            {/* Modal Top Bar */}
            <div className="d-flex justify-content-between align-items-center pb-3 mb-4 border-bottom border-danger border-opacity-25">
              <div className="d-flex align-items-center gap-2 flex-wrap">
                <span className={styles.modalBadge}>{selectedCategory}</span>
                <span className="text-white fw-bold fs-4">Question #{activeQuestion.id}</span>
                {isGamblingCategory && isWagerConfirmed && activeTier && (
                  <span
                    className="badge rounded-pill px-3 py-2 fw-bold"
                    style={{
                      background: 'rgba(15, 23, 42, 0.9)',
                      color: activeTier.accent,
                      border: `1px solid ${activeTier.border}`,
                      letterSpacing: '1px',
                      fontSize: '0.85rem',
                    }}
                  >
                    {activeTier.icon} {activeTier.label} ({activeTier.gainText} / {activeTier.lossText})
                  </span>
                )}
              </div>

              <div className="d-flex align-items-center gap-2">
                {isGamblingCategory && isWagerConfirmed && (
                  <button
                    type="button"
                    onClick={handleChangeWager}
                    className="btn btn-sm btn-outline-warning fw-semibold px-3"
                  >
                    Change Tier
                  </button>
                )}
                <button
                  onClick={handleCloseQuestionModal}
                  className="btn btn-sm btn-outline-light rounded-circle px-2"
                  aria-label="Close"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* STEP A (GAMBLING ONLY): Select DIAMOND / GOLD / SILVER BEFORE Question Appears */}
            {isGamblingCategory && !isWagerConfirmed ? (
              <div className="py-4 text-center">
                <span
                  className="text-uppercase small fw-bold d-block mb-2"
                  style={{ letterSpacing: '2px', color: '#facc15' }}
                >
                  Gambling Round • Question #{activeQuestion.id} Locked
                </span>
                <h2 className="display-6 fw-bold text-white mb-2">
                  Select Wager Level Before Revealing Question
                </h2>
                <p className="text-secondary mb-4">
                  Click DIAMOND, GOLD, or SILVER to lock in the wager and open the question.
                </p>

                <div className="row g-4 justify-content-center">
                  {WAGER_TIERS.map((tier) => (
                    <div key={tier.id} className="col-12 col-md-4">
                      <button
                        type="button"
                        onClick={() => handlePickWagerAndReveal(tier.id)}
                        className="w-100 h-100 p-4 rounded-4 text-start"
                        style={{
                          background: tier.bg,
                          border: `2px solid ${tier.border}`,
                          boxShadow: tier.glow,
                          transition: 'transform 0.2s ease',
                          cursor: 'pointer',
                        }}
                      >
                        <div className="d-flex justify-content-between align-items-center mb-3">
                          <span
                            className="fw-bold text-uppercase"
                            style={{
                              color: tier.accent,
                              letterSpacing: '1.5px',
                              fontSize: '1.05rem',
                            }}
                          >
                            {tier.icon} {tier.label}
                          </span>
                          <span
                            className="badge rounded-pill px-3 py-1"
                            style={{
                              backgroundColor: 'rgba(15, 23, 42, 0.75)',
                              color: tier.accent,
                              border: `1px solid ${tier.border}`,
                            }}
                          >
                            SELECT →
                          </span>
                        </div>

                        <div
                          className="fw-bold text-white mb-2"
                          style={{ fontSize: '2.25rem', lineHeight: 1.1 }}
                        >
                          ±{tier.points} PTS
                        </div>

                        <div className="d-flex justify-content-between fw-bold pt-2 border-top border-light border-opacity-10">
                          <span className="text-success">Correct: {tier.gainText}</span>
                          <span className="text-danger">Wrong: {tier.lossText}</span>
                        </div>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <>
                {/* BIG TIMER FOR ALL CATEGORIES */}
                <QuestionTimer key={`${selectedCategory}-${activeQuestion.id}-${selectedWager || 'std'}`} />

                {/* BIG QUESTION DISPLAY AREA FOR ALL CATEGORIES */}
                {/* BIG QUESTION DISPLAY AREA FOR ALL CATEGORIES */}
<div className="py-3 text-center">
  <span
    className="text-uppercase fw-bold d-block mb-2"
    style={{ letterSpacing: '2.2px', fontSize: '0.9rem', color: '#f87171' }}
  >
    Question for Candidate
  </span>

  {/* 1. Photo clue (renders only if imageUrl is set) */}
  {activeQuestion.imageUrl && (
    <div className="my-3 mx-auto" style={{ maxWidth: '620px' }}>
      <img
        key={activeQuestion.imageUrl}
        src={activeQuestion.imageUrl}
        alt={`Question ${activeQuestion.id} clue`}
        className="img-fluid rounded-4 border border-light border-opacity-25 shadow"
        style={{ maxHeight: '360px', objectFit: 'contain' }}
      />
    </div>
  )}

  {/* 2. Audio clue (optional) */}
  {activeQuestion.audioUrl && (
    <div className="my-3 p-3 rounded-4 mx-auto" style={{ maxWidth: '560px', background: 'rgba(15, 23, 42, 0.85)' }}>
      <audio key={activeQuestion.audioUrl} controls preload="metadata" className="w-100">
        <source src={activeQuestion.audioUrl} />
      </audio>
    </div>
  )}

  {/* 3. Video clue (optional) */}
  {activeQuestion.videoUrl && (
    <div className="my-3 mx-auto" style={{ maxWidth: '640px' }}>
      <video key={activeQuestion.videoUrl} controls preload="metadata" className="w-100 rounded-4">
        <source src={activeQuestion.videoUrl} />
      </video>
    </div>
  )}

  {/* 4. Question text */}
  <h2
    className={`${styles.bigQuestionText} fw-bold text-white`}
    style={{
      fontSize: 'clamp(1.75rem, 4vw, 3.1rem)',
      lineHeight: 1.28,
    }}
  >
    {activeQuestion.question}
  </h2>

  {/* 5. Revealed Answer / Waiting prompt */}
  {showAnswer ? (
    <div className={styles.answerRevealBox}>
      <div className="small text-uppercase fw-bold text-success mb-1">
        ✓ Official Correct Answer
      </div>
      <div className="display-6 fw-bold text-white">{activeQuestion.answer}</div>
      {activeQuestion.explanation && (
        <p className="text-light opacity-75 mb-0 mt-2">{activeQuestion.explanation}</p>
      )}
    </div>
  ) : (
    <div className={styles.waitingPrompt}>
      GIVE ANSWER WITHIN 30 SECOND
    </div>
  )}
</div>

                {/* Host Action Controls Footer */}
                <div className="mt-4 pt-4 border-top border-danger border-opacity-25 d-flex flex-wrap justify-content-between align-items-center gap-3">
                  <button
                    onClick={() => setShowAnswer((prev) => !prev)}
                    className={`btn btn-lg ${styles.btnShowAnswer}`}
                  >
                    {showAnswer ? 'Hide Answer' : '👁 Show Answer'}
                  </button>

                  <div className="d-flex flex-wrap gap-3">
                    <button
                      onClick={() => handleMarkResult('correct')}
                      className={`btn btn-lg ${styles.btnCorrect}`}
                    >
                      ✓ Correct{isGamblingCategory && activeTier ? ` (+${activeTier.points})` : ''}
                    </button>
                    <button
                      onClick={() => handleMarkResult('incorrect')}
                      className={`btn btn-lg ${styles.btnIncorrect}`}
                    >
                      ✕ Incorrect{isGamblingCategory && activeTier ? ` (-${activeTier.points})` : ''}
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* =========================================================
2. BIG RESULT CELEBRATION / INCORRECT POP-UP MODAL
         ========================================================= */}
      {resultPopup && (
        <div className={styles.modalBackdrop}>
          <div
            className={`${styles.resultModal} ${
              resultPopup === 'correct' ? styles.resultModalCorrect : styles.resultModalIncorrect
            }`}
          >
            {resultPopup === 'correct' ? (
              <>
                <div className={styles.confettiBurst}>🎉 🏆 🎉</div>
                <div className={styles.resultIconCircleCorrect}>✓</div>
                <h1 className={styles.resultTitleCorrect}>CONGRATULATIONS!</h1>
                <h3 className="text-white fw-bold mt-2">Your Answer is Correct!</h3>
                {isGamblingCategory && activeTier && lastWagerDelta !== null && (
                  <div
                    className="mt-3 px-4 py-2 rounded-pill d-inline-block fw-bold"
                    style={{
                      background: 'rgba(15, 23, 42, 0.8)',
                      color: activeTier.accent,
                      border: `1px solid ${activeTier.border}`,
                    }}
                  >
                    {activeTier.icon} {activeTier.label} Wager: +{activeTier.points} Points
                  </div>
                )}
                <p className="text-light opacity-75 mt-3 mb-4 fs-5">
                  Well played! {selectedCategory} — Question #{activeQuestion?.id} completed.
                </p>
              </>
            ) : (
              <>
                <div className={styles.resultIconCircleIncorrect}>✕</div>
                <h1 className={styles.resultTitleIncorrect}>INCORRECT ANSWER</h1>
                <h4 className="text-white fw-semibold mt-2">Your Answer is Incorrect</h4>
                {isGamblingCategory && activeTier && lastWagerDelta !== null && (
                  <div
                    className="mt-3 px-4 py-2 rounded-pill d-inline-block fw-bold"
                    style={{
                      background: 'rgba(15, 23, 42, 0.8)',
                      color: activeTier.accent,
                      border: `1px solid ${activeTier.border}`,
                    }}
                  >
                    {activeTier.icon} {activeTier.label} Wager: -{activeTier.points} Points
                  </div>
                )}
              </>
            )}

            <button
              onClick={
                resultPopup === 'incorrect' ? handleCloseResultPopup : handleBackToBoard
              }
              className={`btn btn-lg px-5 fw-bold mt-3 ${
                resultPopup === 'correct' ? styles.btnCorrect : styles.btnCrimson
              }`}
            >
              {resultPopup === 'incorrect'
                ? 'Back to Same Question →'
                : 'Back to Number Board →'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}