const inputEL=document.querySelector('.input')
const btnEL=document.querySelector('.btn')
const qr=document.querySelector('.QRcode')

btnEL.addEventListener('click',()=>{
    const text=inputEL.value
    if(text===''){
        alert('لطفا یک متن وارد کنید')
        return;
    }
    const qrurl=`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${text}`
    qr.innerHTML=`<img class=img src=${qrurl} alt="qr code" />`;
   
})