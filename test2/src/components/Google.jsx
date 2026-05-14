import React from 'react'

function Google() {
    return (
        <div>
            0. 구글로 로그인 <br />
            1. 구글로 로그인이 처음인 경우(전달받은 providerId 가 없다면) - 만들어지는 user 이고, <br />
            user : {"{ number: 1 , createdAt: 20260513 , mappingId (number + createdAt): 202605131 , name: 홍길동(구글이름) , nickName: null , email: test@gmail.com(구글이메일) , password: null , gender: null , birth: null }"} <br />
            동일한 설문 페이지에서 로그인 시도 방식에 따라 제목 및 입력값을 다르게 할 수 있고,
            수강생 / 강사 회원가입도 마찬가지로 페이지에서 처리가능함
            <hr />
            <h1>회원 정보 입력</h1>
            <form>
                <button>강사</button>
                <button>수강생</button> <br />
                <label>이름 : </label> <input type='text' value="홍길동" />*<br />
                <label>닉네임 : </label> <input type='text' />*<br />
                <label>이메일 : </label> <input type='text' value="test@example.com" disabled />*<br />
                <label>비밀번호 : </label> <input type='text' />*<br /> (마이페이지를 위한 절차입니다) <br />
                <label>성별 : </label> <input type='text' />*<br />
                <label>생년월일 : </label> <input type='text' />*<br />
            </form>
            <br />
            2. 구글로 로그인을 이미 한 적이 있는 경우(전달받은 providerId 가 있다면) - 시스템 상 즉시 로그인
            <hr />
            <h2>결국 입력 다 받으면 user 가 null이 없는 형태로 완성됨</h2>
        </div>
    )
}

export default Google
