const zodiacSigns = [
  "Aries","Taurus","Gemini","Cancer","Leo", "Virgo", "Libra",
  "Scorpio","Sagittarius","Capricorn","Aquarius","Pisces"
];

const compliments = [
  "You have a heart of gold",
  "You're a good listener",
  "Your smile brightens the room",
  "You bring out the best in people",
  "You have a creative spark",
  "You're incredibly thoughtful",
  "You make people feel valued",
  "Your positivity is contagious",
  "You have a calming presence",
  "You're full of wisdom",
  "You inspire those around you",
  "You have a great sense of humor",
  "You're dependable and trustworthy",
  "You radiate kindness",
  "You're a natural leader",
  "You make challenges look easy",
  "You have a gift for empathy",
  "You're admired for your resilience",
  "You spread joy wherever you go",
  "You're a source of strength",
  "You have a beautiful soul",
  "You're patient and understanding",
  "You make people feel comfortable",
  "You're full of brilliant ideas",
  "You have a generous spirit",
  "You're courageous and bold",
  "You bring peace to chaos",
  "You're an amazing friend",
  "You light up the darkest days",
  "You're someone people can count on",
  "You make the world a better place"
];

const victimCardCompliment = [
  "You’ve overcome so much with grace",
  "Your resilience is truly inspiring",
  "You carry strength in every step",
  "Life’s challenges have only made you wiser",
  "Your courage shines through adversity",
  "You deserve peace and happiness",
  "Your story is one of triumph",
  "You’ve turned pain into power",
  "Your perseverance is admirable",
  "You radiate hope even in tough times",
  "Your journey shows incredible bravery",
  "You’ve faced storms and still shine",
  "Your heart remains kind despite hardships",
  "You inspire others with your endurance",
  "Your spirit is unbreakable",
  "You’ve grown stronger through struggles",
  "Your compassion is a gift to the world",
  "You’ve proven that healing is possible",
  "Your light guides others in darkness",
  "You are a living example of resilience"
];

const astrologyRecommendations = [
  "Take time to meditate daily",
  "Trust your intuition more often",
  "Keep a gratitude journal",
  "Spend time in nature for balance",
  "Focus on self-care this week",
  "Listen to your inner voice",
  "Practice patience with loved ones",
  "Embrace new opportunities fearlessly",
  "Stay open to learning from others",
  "Balance work with relaxation",
  "Celebrate small victories in life",
  "Strengthen bonds with family",
  "Let go of past negativity",
  "Visualize your goals clearly",
  "Be mindful of your energy",
  "Seek harmony in relationships",
  "Stay grounded during challenges",
  "Express creativity freely",
  "Trust the timing of the universe",
  "Practice kindness every day",
  "Stay adaptable to change",
  "Focus on long-term growth",
  "Nurture your spiritual side",
  "Be confident in your decisions",
  "Take breaks to recharge",
  "Surround yourself with positivity",
  "Reflect on your achievements",
  "Stay true to your values",
  "Welcome love with an open heart",
  "Believe in your unique journey"
];

const astrologyPredictions = [
  "A new opportunity will open doors for you soon",
  "Your hard work will be recognized in unexpected ways",
  "A meaningful connection will brighten your path",
  "Financial stability is within reach this month",
  "Your creativity will lead to exciting breakthroughs",
  "A long-awaited answer will finally arrive",
  "You’ll find peace in letting go of old worries",
  "Travel may bring you joy and new insights",
  "Your intuition will guide you to success",
  "An unexpected gift will lift your spirits",
  "You’ll discover strength you didn’t know you had",
  "A reunion will bring happiness and closure",
  "Your kindness will return to you multiplied",
  "A new friendship will blossom beautifully",
  "Your patience will pay off in surprising ways",
  "Romance may spark when you least expect it",
  "You’ll gain clarity on an important decision",
  "Your energy will attract positive opportunities",
  "A challenge will turn into a valuable lesson",
  "You are entering a phase of growth and abundance"
];


const form = document.getElementById('astroForm');

form.addEventListener('submit',(e)=>{
    e.preventDefault();

    const fname = document.getElementById('fname').value;
    const lname = document.getElementById('lname').value;
    const day = parseInt(document.getElementById('day').value);
    const month =parseInt(document.getElementById('month').value);
    const year = parseInt(document.getElementById('year').value);

    const text = `Hi ${fname} ${lname} , Your Zodiac sign is ${zodiacSigns[month-1]}
    ${compliments[day-1]} , ${victimCardCompliment[year%20]} , ${astrologyRecommendations[(day*month)%30]} , ${astrologyPredictions[(fname.length * lname.length)%20]}`;

    document.getElementById('result').textContent = text;

    form.reset();

})
