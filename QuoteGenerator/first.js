const quotes = [
  "Honesty is the best policy",
  "Knowledge is power",
  "Hard work beats talent when talent doesn’t work hard",
  "Success is not final, failure is not fatal: it is the courage to continue that counts",
  "Do good and good will come to you",
  "Patience is bitter, but its fruit is sweet",
  "Happiness depends upon ourselves",
  "Kindness is a language which the deaf can hear and the blind can see",
  "Dream big and dare to fail",
  "The best way to predict the future is to create it",
  "Believe you can and you’re halfway there",
  "Every day is a second chance",
  "Discipline is the bridge between goals and accomplishment",
  "Small steps every day lead to big results",
  "Gratitude turns what we have into enough",
  "Courage is grace under pressure",
  "Learning never exhausts the mind",
  "Perseverance is not a long race; it is many short races one after another",
  "Happiness is not something ready made. It comes from your own actions",
  "The only limit to our realization of tomorrow is our doubts of today"
];

const quote = document.querySelector('h1');
const button = document.querySelector('button');

button.addEventListener('click' ,()=>{
    const index = Math.floor(Math.random()*20);
    quote.textContent = quotes[index];
})


