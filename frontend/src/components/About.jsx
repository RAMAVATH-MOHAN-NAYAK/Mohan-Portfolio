import React from 'react'
export default function About(){
  return (
    <section id="about" className="about">
      <img alt="Mohan" className="portrait" src="/portrait2.jpg" />
      <div>
        <h2>About Me</h2>
        <p>

Hello! I’m Mohan Nayak, a pre-final year student pursuing a B.Tech in Information Technology (2023–2027) at Dr. B. R. Ambedkar National Institute of Technology (NIT) Jalandhar, Punjab, India. <br /> <br />

I’m a passionate MERN Stack Web Developer with a keen interest in the Artificial Intelligence and Machine Learning (AI/ML) domain. <br /> Over time, I’ve built several projects that combine web technologies with intelligent systems. <br /> I’m currently exploring advanced concepts in AI/ML to strengthen my technical expertise. <br /> <br />

Beyond academics, I’m actively involved in sports — I’m a Kabaddi player and the Captain of the NIT Jalandhar Kabaddi Team. Under my leadership, our team proudly won the Inter-NIT Kabaddi Tournament, an achievement that reflects my dedication, teamwork, and leadership skills both on and off the field. <br /> <br />

I’m always eager to learn, build, and collaborate on impactful projects that bridge technology and innovation.</p> <br />

<button
          className="resume-button"
          onClick={() => window.open('/resume.pdf', '_blank')}
        >
          View Resume
        </button>
      </div>
    </section>
  )
}
