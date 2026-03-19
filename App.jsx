import React from 'react'
import  "./assets/ipl.jpg";
import "./index.css"
const App = () => {
const ipl2026Teams = [
  {
    team: "Chennai Super Kings",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/2/2b/Chennai_Super_Kings_Logo.svg/500px-Chennai_Super_Kings_Logo.svg.png",
    titlesWon: 5,
    players: [
      { name: "MS Dhoni", age: 44 },
      { name: "Ruturaj Gaikwad", age: 28 },
      { name: "Ravindra Jadeja", age: 37 },
      { name: "Deepak Chahar", age: 33 },
      { name: "Moeen Ali", age: 38 }
    ]
  },

  {
    team: "Mumbai Indians",
    logo: "https://upload.wikimedia.org/wikipedia/en/c/cd/Mumbai_Indians_Logo.svg",
    titlesWon: 5,
    players: [
      { name: "Rohit Sharma", age: 38 },
      { name: "Hardik Pandya", age: 32 },
      { name: "Jasprit Bumrah", age: 32 },
      { name: "Suryakumar Yadav", age: 35 },
      { name: "Tilak Varma", age: 24 }
    ]
  },

  {
    team: "Royal Challengers Bengaluru",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/d/d4/Royal_Challengers_Bengaluru_Logo.svg/330px-Royal_Challengers_Bengaluru_Logo.svg.png",
    titlesWon: 1,
    players: [
      { name: "Virat Kohli", age: 37 },
      { name: "Rajat Patidar", age: 33 },
      { name: "Glenn Maxwell", age: 37 },
      { name: "Mohammed Siraj", age: 31 },
      { name: "Faf du Plessis", age: 41 }
    ]
  },

  {
    team: "Kolkata Knight Riders",
    logo: "https://upload.wikimedia.org/wikipedia/en/4/4c/Kolkata_Knight_Riders_Logo.svg",
    titlesWon: 3,
    players: [
      { name: "Andre Russell", age: 37 },
      { name: "Sunil Narine", age: 38 },
      { name: "Shreyas Iyer", age: 32 },
      { name: "Rinku Singh", age: 28 },
      { name: "Varun Chakravarthy", age: 34 }
    ]
  },

  {
    team: "Sunrisers Hyderabad",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/5/51/Sunrisers_Hyderabad_Logo.svg/500px-Sunrisers_Hyderabad_Logo.svg.png",
    titlesWon: 1,
    players: [
      { name: "Pat Cummins", age: 33 },
      { name: "Abhishek Sharma", age: 25 },
      { name: "Rahul Tripathi", age: 35 },
      { name: "Heinrich Klaasen", age: 35 },
      { name: "Bhuvneshwar Kumar", age: 36 }
    ]
  },

  {
    team: "Rajasthan Royals",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/5/5c/This_is_the_logo_for_Rajasthan_Royals%2C_a_cricket_team_playing_in_the_Indian_Premier_League_%28IPL%29.svg/500px-This_is_the_logo_for_Rajasthan_Royals%2C_a_cricket_team_playing_in_the_Indian_Premier_League_%28IPL%29.svg.png",
    titlesWon: 1,
    players: [
      { name: "Sanju Samson", age: 31 },
      { name: "Jos Butler", age: 35 },
      { name: "Yuzvendra Chahal", age: 35 },
      { name: "Trent Boult", age: 37 },
      { name: "Riyan Parag", age: 25 }
    ]
  },

  {
    team: "Delhi Capitals",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/3/34/Lucknow_Super_Giants_Logo.svg/500px-Lucknow_Super_Giants_Logo.svg.png",
    titlesWon: 0,
    players: [
      { name: "Rishabh Pant", age: 28 },
      { name: "Axar Patel", age: 32 },
      { name: "Kuldeep Yadav", age: 31 },
      { name: "Prithvi Shaw", age: 27 },
      { name: "David Warner", age: 39 }
    ]
  },

  {
    team: "Punjab Kings",
    logo: "https://upload.wikimedia.org/wikipedia/en/d/d4/Punjab_Kings_Logo.svg",
    titlesWon: 0,
    players: [
      { name: "Shikhar Dhawan", age: 40 },
      { name: "Arshdeep Singh", age: 27 },
      { name: "Sam Curran", age: 28 },
      { name: "Liam Livingstone", age: 33 },
      { name: "Jonny Bairstow", age: 36 }
    ]
  },

  {
    team: "Lucknow Super Giants",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/3/34/Lucknow_Super_Giants_Logo.svg/500px-Lucknow_Super_Giants_Logo.svg.png",
    titlesWon: 0,
    players: [
      { name: "KL Rahul", age: 34 },
      { name: "Nicholas Pooran", age: 31 },
      { name: "Marcus Stoinis", age: 36 },
      { name: "Ravi Bishnoi", age: 25 },
      { name: "Quinton de Kock", age: 33 }
    ]
  },

  {
    team: "Gujarat Titans",
    logo: "https://upload.wikimedia.org/wikipedia/en/0/09/Gujarat_Titans_Logo.svg",
    titlesWon: 1,
    players: [
      { name: "Shubman Gill", age: 26 },
      { name: "Rashid Khan", age: 28 },
      { name: "David Miller", age: 37 },
      { name: "Mohammed Shami", age: 36 },
      { name: "Sai Sudharsan", age: 24 }
    ]
  }
];


  return (
  <>

  <div className="h-full w-full bg-cover bg-center bg-amber-400 p-4 ">
      <div className='flex justify-center-safe gap-4 items-center flex-wrap  p-3'>
    {ipl2026Teams.map((teams,index)=>{
      console.log(teams);
      
      return (
       
        <div key={index} className='h-max w-[350px] bg-gray-50 rounded-xl transition-all hover:scale-102 hover:shadow-md hover:bg-[url("https://imgs.search.brave.com/qEOSjSORrzaJ-rtNlZ0zBlm9Butd8DhiyyYOOy8BCfU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbS5y/ZWRpZmYuY29tL25l/d3MvMjAyNi9tYXIv/aXBsLTIwMjYuZ2lm.gif" )] '>
            <img className='h-[200px] w-[200px] justify-self-center' src={teams.logo} alt="hi" />
            <h1 className='text-center text-xl font-bold '>🏏{teams.team}<br/>Trophy Won:{teams.titlesWon}</h1>
             <h1 className='text-center font-medium text-sm underline'>Players-Age</h1>
            {teams.players.map((play,index)=>{
              console.log(play.name);
              return(
                
              <p key={index} className='text-center  text-sm  font-medium'>{play.name}-{play.age}</p>
              
              )
            })}
        </div>
        
        
      )
    })}
    </div>
    </div>
  
  </>
  )
}

export default App