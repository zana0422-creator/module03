import { useState } from "react"
import Kakao from "./components/Kakao";
import Google from "./components/Google";
import Signup from "./components/Signup";

function App() {

  const [state, setState] = useState(0);


  return (
    <div>
      <button onClick={() => setState(1)}>카카오</button>
      <button onClick={() => setState(2)}>구글</button>
      <button onClick={() => setState(3)}>회원가입</button>
      <hr />
      {state === 1 && <Kakao />}
      {state === 2 && <Google />}
      {state === 3 && <Signup />}
      <hr />
      <h2>최종 유저 예시</h2>
      <div>
        <p className={{ margin: 0, padding: 0 }}>user : {"{ "}</p>
        <p className={{ margin: 0, padding: 0 }}>(PK)number: n , </p>
        <p className={{ margin: 0, padding: 0 }}>createdAt: 20260513 ,</p>
        <p className={{ margin: 0, padding: 0 }}>mappingId: 20260513n ,</p>
        <p className={{ margin: 0, padding: 0 }}>name: xxx ,</p>
        <p className={{ margin: 0, padding: 0 }}>(U)nickName: xxx ,</p>
        <p className={{ margin: 0, padding: 0 }}>(U)email: xxx ,</p>
        <p className={{ margin: 0, padding: 0 }}>password: xxx ,</p>
        <p className={{ margin: 0, padding: 0 }}>gender: xxx , </p>
        <p className={{ margin: 0, padding: 0 }}>birth: xxx , </p> <br />
        <p className={{ margin: 0, padding: 0 }}>provider: kakao | google | null ,</p>
        <p className={{ margin: 0, padding: 0 }}>(U)providerId : xxx | null </p> {" }"}
      </div>
    </div>
  )
}

export default App
