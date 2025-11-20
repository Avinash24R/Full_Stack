import { useState } from 'react'
import './App.css'

function App() {
  const [voteA, setVoteA] = useState(0)
  const [voteB, setVoteB] = useState(0)
  const [voteC, setVoteC] = useState(0)


  const getLeader =() =>{
    const maxVotes = Math.max(voteA, voteB, voteC);
    if (maxVotes === 0) return "No votes yet";
    const leaders = [];
    if (voteA === maxVotes) leaders.push("Candidate A");
    if (voteB === maxVotes) leaders.push("Candidate B");
    if (voteC === maxVotes) leaders.push("Candidate C");
    return leaders.join(" & ") + " is/are leading";
  }
  const resetVotes =()=>{
    setVoteA(0);
    setVoteB(0);
    setVoteC(0);
  }
  return (

      <div className="vote-container">
      <h1>Voting App</h1>
      <div className="vote-buttons">
        <button onClick={() => setVoteA(voteA + 1)}>Vote for Candidate A</button>
        <button onClick={() => setVoteB(voteB + 1)}>Vote for Candidate B</button>
        <button onClick={() => setVoteC(voteC + 1)}>Vote for Candidate C</button>
      </div>
      <div className="vote-counts">
        <p>Candidate A: {voteA}</p>
        <p>Candidate B: {voteB}</p>
        <p>Candidate C: {voteC}</p>
      </div>
      <div className="leader-message">
        <strong>{getLeader()}</strong>
      </div>
      <button className="reset-btn" onClick={resetVotes}>Reset</button>
    </div>

  )
}

export default App
