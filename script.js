const $=id=>document.getElementById(id);
for(let i=0;i<22;i++){
    let x=document.createElement('span');
    x.className='float';
    x.textContent=['♡','♥','✧','❀'][i%4];
    Object.assign(x.style,{
        left:((i*37+7)%100)+'%',top:((i*23+4)%100)+'%',fontSize:(12+i%5*6)+'px',animationDelay:-(i%5)+'s'
    });
    $('decor').append(x)
}
$('open').onclick=()=>{
    $('open').disabled=true;
    $('envelope').classList.add('opening');
    setTimeout(()=>{
        $('closed').hidden=true;$('card').classList.add('show');$('accept').focus({
            preventScroll:true
        })
    },650)
};
$('accept').onclick=()=>{
    $('modal').hidden=false;
    $('close').focus();
    for(let i=0;i<45;i++){
        let x=document.createElement('span');
        x.className='confetti';
        x.textContent=['♥','♡','✦','🍀'][i%4];
        Object.assign(x.style,{
            left:Math.random()*100+'%',color:['#73cc91','#b3e6c4','#6db184'][i%3],fontSize:12+Math.random()*20+'px',animationDelay:Math.random()*.7+'s'
        });
        document.body.append(x);
        setTimeout(()=>x.remove(),3700)
    }
};
function closeModal(){
    $('modal').hidden=true;
    $('accept').focus()
}
$('close').onclick=closeModal;
$('modal').onclick=e=>{
    if(e.target===$('modal'))closeModal()
};
document.addEventListener('keydown',e=>{
    if(!$('modal').hidden&&e.key==='Escape')closeModal();if(!$('modal').hidden&&e.key==='Tab'){
        e.preventDefault();$('close').focus()
    }
});
