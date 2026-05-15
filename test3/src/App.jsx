import { useState } from "react"
import './App.css'
import img from './assets/images.jpeg'
import texi from './assets/texi.png'
import arrow from './assets/arrow-left (1).png'
import logout from './assets/log-out.png'

function App() {
  const [pageMove, setPageMove] = useState(true);
  const [onTexi, setOnTexi] = useState(false);
  const [ex, setEx] = useState(false);
  const [move, setMove] = useState(true);
  const [expHover, setExpHover] = useState(false);

  const handleClick = () => {
    setPageMove(!pageMove);
  }

  const handleTexiClick = () => {
    setOnTexi(!onTexi);
  }

  return (
    <>
      {move ? <div className="container">
        <div className="main-header">🍑MOMO CITY</div>
        <div className="logout">
          <img src={logout} alt="로그아웃" onMouseEnter={() => setEx(true)} onMouseLeave={() => setEx(false)} className="logout-img"></img>
          {ex ? <div className="fuck">로그아웃</div> : <div className="fuck" style={{ backgroundColor: "rgba(0,0,0,0)" }}></div>}
        </div>
        <div className="list">
          <div className="arrow" onClick={() => setMove(false)}>
            <img src={arrow} alt="화살표"></img>
          </div>
          <div className="header">
            <div className="text-container">
              <div className={`header-text ${pageMove ? "selected" : ""}`} onClick={handleClick}>강의 목록</div>
              <div className={`header-text ${!pageMove ? "selected" : ""}`} onClick={handleClick}>내 강의</div>
            </div>
          </div>
          <div className="line"></div>
          {pageMove ? <div className="search">
            <input type="text" placeholder="검색어를 입력해주세요." className="searchbar"></input>
            <div className="btn">검색</div>
            <div className="btn">필터</div>
          </div> : ""}
          <div className="items">
            <div className="item">
              <img src={img} alt="이미지" className="img"></img>
              <div className="title-category">
                <div className="category">체육관</div>
                <div className="title">농린이의 첫 걸음마 떼기</div>
              </div>
              <div className="content">하루에 1시간만 투자하면 당신도 강백호가 될 수 있습니다!!</div>
              <div className="review">⭐4.5 / 5.0</div>
            </div>
            <div className="item">
              <img src={img} alt="이미지" className="img"></img>
              <div className="title-category">
                <div className="category">체육관</div>
                <div className="title">농린이의 첫 걸음마 떼기</div>
              </div>
              <div className="content">하루에 1시간만 투자하면 당신도 강백호가 될 수 있습니다!!</div>
              <div className="review">⭐4.5 / 5.0</div>
            </div>
            <div className="item">
              <img src={img} alt="이미지" className="img"></img>
              <div className="title-category">
                <div className="category">체육관</div>
                <div className="title">농린이의 첫 걸음마 떼기</div>
              </div>
              <div className="content">하루에 1시간만 투자하면 당신도 강백호가 될 수 있습니다!!</div>
              <div className="review">⭐4.5 / 5.0</div>
            </div>
            <div className="item">
              <img src={img} alt="이미지" className="img"></img>
              <div className="title-category">
                <div className="category">체육관</div>
                <div className="title">농린이의 첫 걸음마 떼기</div>
              </div>
              <div className="content">하루에 1시간만 투자하면 당신도 강백호가 될 수 있습니다!!</div>
              <div className="review">⭐4.5 / 5.0</div>
            </div>
            <div className="item">
              <img src={img} alt="이미지" className="img"></img>
              <div className="title-category">
                <div className="category">체육관</div>
                <div className="title">농린이의 첫 걸음마 떼기</div>
              </div>
              <div className="content">하루에 1시간만 투자하면 당신도 강백호가 될 수 있습니다!!</div>
              <div className="review">⭐4.5 / 5.0</div>
            </div>
            <div className="item">
              <img src={img} alt="이미지" className="img"></img>
              <div className="title-category">
                <div className="category">체육관</div>
                <div className="title">농린이의 첫 걸음마 떼기</div>
              </div>
              <div className="content">하루에 1시간만 투자하면 당신도 강백호가 될 수 있습니다!!</div>
              <div className="review">⭐4.5 / 5.0</div>
            </div>
            <div className="item">
              <img src={img} alt="이미지" className="img"></img>
              <div className="title-category">
                <div className="category">체육관</div>
                <div className="title">농린이의 첫 걸음마 떼기</div>
              </div>
              <div className="content">하루에 1시간만 투자하면 당신도 강백호가 될 수 있습니다!!</div>
              <div className="review">⭐4.5 / 5.0</div>
            </div>
          </div>
          <div className="texi" onClick={handleTexiClick}>
            <img src={texi} alt="택시" className="texi-img"></img>
          </div>
          {onTexi ?
            <div className="texi-list">
              <div className="texi-text">집</div>
              <div className="texi-line"></div>
              <div className="texi-text">은행</div>
              <div className="texi-line"></div>
              <div className="texi-text">상점</div>
              <div className="texi-line"></div>
              <div className="texi-text">도서관</div>
            </div>
            : ""}
        </div>
      </div> : <div className="container">
        <div className="main-header">🍑MOMO CITY</div>
        <div className="logout">
          <img src={logout} alt="로그아웃" onMouseEnter={() => setEx(true)} onMouseLeave={() => setEx(false)} className="logout-img"></img>
          {ex ? <div className="fuck">로그아웃</div> : <div className="fuck" style={{ backgroundColor: "rgba(0,0,0,0)" }}></div>}
        </div>
        <div className="list2">
          {expHover && <div className="ex-exp">업그레이드까지 남은 강의 개수</div>}
          <div className="info">
            <div className="info-title">체육관 Lv.1</div>
            <div className="exp-container" onMouseEnter={() => setExpHover(true)} onMouseLeave={() => setExpHover(false)}>
              <div className="expbar">
                <div className="green"></div>
                <div className="gray"></div>
              </div>
              <div className="exp">2/5</div>
            </div>
          </div>
          <button className="move-btn" onClick={() => setMove(true)}>강의실 가기</button>
          <div className="texi" onClick={handleTexiClick}>
            <img src={texi} alt="택시" className="texi-img"></img>
          </div>
          {onTexi ?
            <div className="texi-list">
              <div className="texi-text">집</div>
              <div className="texi-line"></div>
              <div className="texi-text">은행</div>
              <div className="texi-line"></div>
              <div className="texi-text">상점</div>
              <div className="texi-line"></div>
              <div className="texi-text">도서관</div>
            </div>
            : ""}
        </div>
      </div>
      }
    </>
  )
}

export default App
