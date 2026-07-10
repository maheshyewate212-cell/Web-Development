  const div = document.querySelector('div');
  
setInterval(()=>{
    let time = new Date();
    div.textContent = time.toLocaleTimeString();
},1000);

// let date = new Date();
// const date1 = document.getElementById('date');
// date1.textContent = date.toLocaleDateString();