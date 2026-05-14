import React from 'react'

function Signup() {
    return (
        <div>
            자체 회원 가입 <br />
            동일한 설문 페이지에서 로그인 시도 방식에 따라 제목 및 입력값을 다르게 할 수 있고,
            수강생 / 강사 회원가입도 마찬가지로 페이지에서 처리가능함
            <hr />
            <h1>회원 가입</h1>
            <form>
                <button>강사</button>
                <button>수강생</button> <br />
                <label>이름 : </label> <input type='text' />*<br />
                <label>닉네임 : </label> <input type='text' />*<br />
                <label>이메일 : </label> <input type='text' /><button>인증</button>*<br />
                <label>비밀번호 : </label> <input type='text' />*<br />
                <label>성별 : </label> <input type='text' />*<br />
                <label>생년월일 : </label> <input type='text' />*<br />
            </form>
            <hr />
            <h2>결국 입력 다 받으면 user 가 providerId = null 을 제외하고 null 이 없는 형태로 완성됨</h2>
        </div>
    )
}

export default Signup
