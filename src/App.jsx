import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Box from "./component/Box"

// 1. 박스 2개 : 나와 컴퓨터 (타이틀, 사진 정보, 결과값)
// 2. 가위 바위 보 버튼이 있다
// 3. 버튼을 클릭하면 클릭한 값이 박스에 보임
// 4. 컴퓨터는 랜덤하게 선택이 된다.(난수?)

// 5. 3,4 의 결과를 가지고 누가 이겼는지 승패를 따진다.
// 6. 승패 결과에 따라 테두리 색이 바뀐다. (이기면-초록, 지면-빨강, 비기면-검정색)

const choice = {
  rock:{
    name:"Rock",
    img:"http://itsys.hansung.ac.kr/WebEditor/upload/images/bawi.gif",
  },
  scissors:{
    name:"Scissors",
    img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdfm6ReSaINC2HWYEigEvZoVNPm5Q8wrp9lg&s"
  },
  paper:{
    name:"Paper",
    img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQm3G3D1wPW85rqDsfWo2UVX8ssxLyZWrOdhg&s"
  }
}
function App() {
  const [userSelect,setUserSelect] = useState(null)
  
  const [computerSelect,setComputerSelect] = useState(null)

  const [result,setResult] = useState("")

  const [computerResult,setComputerResult] = useState("")

  const play =(userChoice)=>{
    setUserSelect(choice[userChoice]);
    let computerChoice = randomChoice();
    setComputerSelect(choice[computerChoice]);
    setResult(judgement(choice[userChoice],choice[computerChoice]));
    setComputerResult(oppositeResult(judgement(choice[userChoice],choice[computerChoice])))
  };
  const judgement = (user,computer) =>{
    console.log("user",user,"computer",computer);

    if (user.name === computer.name){
      return "tie"
    }
    else if(user.name === "Rock") return computer.name ==="Scissors"?"win":"lose";
    else if (user.name === "Scissors") return computer.name === "Paper"?"win":"lose";
    else if (user.name === "Paper") return computer.name === "Rock"?"win":"lose";
  };

  const oppositeResult = (result) => {
    if (result === "win") return "lose";
    else if (result === "lose") return "win";
    else return "tie";
  };


  const randomChoice =()=>{
    let itemArray = Object.keys(choice); // 객체에 키값만 뽑아서 array로 만들어주는 함수다.
    let randomItem = Math.floor(Math.random() * itemArray.length);
    let final = itemArray[randomItem];
    return final;
  };

  return (
    <div>
      <div className="main">
      <Box title="You" item={userSelect} result = {result}/>
      <Box title="Computer" item={computerSelect} result = {computerResult}/>
      </div>
      {/* react 는 콜백함수형식으로 넣어두어한다. */}
      <div className="menu">
        <button className ="btn-scissors" onClick={() => play("scissors")}>가위</button> 
        <button className ="btn-rock" onClick={() => play("rock")}>바위</button>
        <button className ="btn-paper" onClick={() => play("paper")}>보</button>
      </div>
    
    
    </div>
  );
}

export default App;
