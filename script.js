
let cart=[];

function login(){
 document.getElementById('loginMsg').innerText='로그인 완료 (학번 인증 시뮬레이션)';
}

function showStatus(){
 document.getElementById('status').innerText=
 '학생회관 식당: 대기 12명 / 예상 15분';
 loadMenu();
}

function loadMenu(){
 let items=['제육덮밥','돈까스','비빔밥'];
 let box=document.getElementById('menu');
 box.innerHTML='';
 items.forEach(x=>{
   let b=document.createElement('button');
   b.innerText=x;
   b.onclick=()=>cart.push(x);
   box.appendChild(b);
 });
}

function order(){
 if(cart.length===0){
  document.getElementById('result').innerText='메뉴를 선택해주세요.';
 } else {
  let num=Math.floor(Math.random()*100)+1;
  document.getElementById('result').innerText=
  '주문 완료! 대기 번호 '+num+'번 / 준비 알림 예정';
 }
}
