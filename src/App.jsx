import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'

function App() {
  //*Setting up the score Counters
  const [score1, setScore1] = useState(0)

  const [score2, setScore2] = useState(0)

  //*Event Handlers
  //Team 1
  function threePointShot1() {
    setScore1(score1 + 3)
  }

  function twoPointShot1() {
    setScore1(score1 + 2)
  }

  function freeThrow1() {
    setScore1(score1 + 1)
  }

  //Team 2
  function threePointShot2() {
    setScore2(score2 + 3)
  }

  function twoPointShot2() {
    setScore2(score2 + 2)
  }

  function freeThrow2() {
    setScore2(score2 + 1)
  }


  return (
    <section>
      <section class="container">
        <h1 class="text-center m-2">Basketball Score Keeper!</h1>
      </section>
      <section class="container">
        <p class="text-center m-5">Track your scores here:</p>
        
        <div class="row">
          <p class="text-center col-6">Team 1: {score1}</p>
          <p class="text-center col-6">Team 2: {score2}</p>
        </div>
        <br/>
        <div class="row">
          <div class="col-6 d-grid gap-1">
            <button type="button" class="btn btn-primary" onClick={freeThrow1}>Free Throw</button>
            <button type="button" class="btn btn-primary" onClick={twoPointShot1}>Two Pointer</button>
            <button type="button" class="btn btn-primary" onClick={threePointShot1}>Three Pointer</button>
          </div>
          <div class="col-6 d-grid gap-1">
            <button type="button" class="btn btn-danger" onClick={freeThrow2}>Free Throw</button>
            <button type="button" class="btn btn-danger" onClick={twoPointShot2}>Two Pointer</button>
            <button type="button" class="btn btn-danger" onClick={threePointShot2}>Three Pointer</button>
          </div>
        </div>
      </section>
    </section>
  )
}

export default App
