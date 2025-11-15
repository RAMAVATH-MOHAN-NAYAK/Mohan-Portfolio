import React, { useEffect } from 'react';
import '../styles.css';
const mock = [
  {index:1,title:'Attentive Game',description:'Game helps you to increase memory power',link:'https://ramavath-mohan-nayak.github.io/Simon_Game/'},
  {index:2,title:'Game progress tracker',description:'Progress-tracking app for gamers',link:'https://github.com/RAMAVATH-MOHAN-NAYAK/Game_Progress_Tracker.git'},
  {index:3,title:'Biomedical collaboration',description:'Tools for collaborative biomedical imaging',link:'https://github.com/RAMAVATH-MOHAN-NAYAK/Biomedical_Collaboration.git'}
]
export default function Projects(){
    useEffect(() => {
    const cards = document.querySelectorAll('.project-card');
    cards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
        const rotateX = -y;
        const rotateY = x;

        card.style.setProperty('--x', `${x}px`);
        card.style.setProperty('--y', `${y}px`);
        card.style.setProperty('--rotateX', `${rotateX}deg`);
        card.style.setProperty('--rotateY', `${rotateY}deg`);
        card.setAttribute('data-hover', true);
      });
      card.addEventListener('mouseleave', () => {
        card.removeAttribute('data-hover');
        card.style.setProperty('--x', `0px`);
        card.style.setProperty('--y', `0px`);
        card.style.setProperty('--rotateX', `0deg`);
        card.style.setProperty('--rotateY', `0deg`);
      });
    });
  }, []);
  return (
    <section id="projects" className="projects">
      {mock.map(p=>(
        <article key={p.index} className="project-card" tabIndex={0}>
          <div className="card-inner">
            <div className="index">{String(p.index).padStart(2,'0')}</div>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <div className="links">
              <a href={p.link} target="_blank">View Project -&gt;</a>
              
            </div>
          </div>
        </article>
      ))}
    </section>
  )
}
