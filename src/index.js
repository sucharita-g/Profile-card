import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles.css';

const skill=[
  {
    skill: "React",
    color: "Blue",
    level: "Beginner"}
,
  {
    skill: "HTML + CSS",
    color: "SKYBLUE",
    level: "Intermediate"
  },
   
    {
    skill: "JavaScript",
    color: "Orange",
    level: "Beginner"
  },

    {
    skill: "Machine-Learning",
    color: "Yellow",
    level: "Advanced"
  },
  
  ];

function App(){
  return <div className="card">
    <Avatar />
    <div className= "data">
      <Intro />
      <SkillList />
    </div>
  </div>
}

function Avatar(){
  return <img className="avatar" src="/img.jpg" alt="Sucharitagopi" />;
}

function Intro(){
  return (<div>
    <h1>Sucharita gopi</h1>
    <p>Currently Pursuing the Bachelor's degree in Computer Science and Engineering and Specialized in Web-Development and Front-end Development and Machine Learning.</p>
  </div>);
}

function SkillList(){
  return( 
  <div className='skill-list'>
     {skill.map((skill) => ( 
      <Skill 
      skill={skill.skill} 
      color={skill.color} 
      level={skill.level}
      />
    ))}

    
  </div>
  );
} 


function Skill({skill, color, level}){
  return (<div className='skill' style ={{backgroundColor: color}}>
    <span>{skill}</span>
    <span>
    {level === "Beginner" && "👍"}
    {level === "Intermediate" && "👌"}
    {level === "Advanced" && "🚀"}
    </span>
   </div>);

}


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals