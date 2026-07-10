const body = document.querySelector('body');

body.addEventListener('click' ,(e)=>{

    const circleElement = document.createElement('div');
    circleElement.classList.add('circle');
    
    const greet=['Hii' ,'Hello' ,'Bonjour' , 'RamRam' ,'Radhe Radhe','Salam' ,'Jai Shri Krishna'];
    const color=['red' ,'green' ,'blue','yellow' ,'aqua','maroon','black','pink','cadetblue','orange','purple'];
    
    circleElement.style.backgroundColor=color[Math.floor(Math.random()*6)];
    circleElement.textContent=greet[Math.floor(Math.random()*greet.length)];

    circleElement.style.top = `${e.clientY-25}px`;
    circleElement.style.left = `${e.clientX-25}px`;

    body.append(circleElement);

    setTimeout(()=>{
        circleElement.remove();
    },5000);
})