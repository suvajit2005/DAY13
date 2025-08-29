// const quotes = [
//   "The best way to get started is to quit talking and begin doing.",
//   "Don’t let yesterday take up too much of today.",
//   "It’s not whether you get knocked down, it’s whether you get up.",
//   "If you are working on something exciting, it will keep you motivated.",
//   "Success is not in what you have, but who you are.",
//   "Difficulties in life are intended to make us better, not bitter.",
//   "Dream bigger. Do bigger.",
//   "Push yourself, because no one else is going to do it for you.",
//   "Great things never come from comfort zones.",
//   "Wake up with determination. Go to bed with satisfaction."
// ];
// const gradients = [
//   "linear-gradient(to right, #ff7e5f, #feb47b)",  // warm sunset
//   "linear-gradient(to right, #6a11cb, #2575fc)",  // purple-blue
//   "linear-gradient(to right, #11998e, #38ef7d)",  // greenish
//   "linear-gradient(to right, #fc5c7d, #6a82fb)",  // pink-purple
//   "linear-gradient(to right, #f7971e, #ffd200)",  // orange-yellow
//   "linear-gradient(to right, #00c6ff, #0072ff)",  // sky blue
//   "linear-gradient(to right, #f953c6, #b91d73)",  // pink-magenta
//   "linear-gradient(to right, #ff9966, #ff5e62)",  // coral red
//   "linear-gradient(to right, #00b09b, #96c93d)",  // green fresh
//   "linear-gradient(to right, #373b44, #4286f4)"   // dark blue
// ];

// // Example: pick a random gradient


// const randomGradient = gradients[Math.floor(Math.random() * gradients.length)];
//  setInterval(function quotegenerator(){
//     const para=document.getElementById('quotes');
//     para.style.color=gradients[randomGradient]

//     const id=Math.floor(Math.random()*quotes.length);
//     para.innerHTML=quotes[id];
    
//     const box=document.getElementsByClassName('random')
//     box[0].style.backgroundColor=gradients[randomGradient]

// }, 4000);
// // Math.floor((Math.random()*(15-10+1)+10))
// const quotes = [
//   "The best way to get started is to quit talking and begin doing.",
//   "Don’t let yesterday take up too much of today.",
//   "It’s not whether you get knocked down, it’s whether you get up.",
//   "If you are working on something exciting, it will keep you motivated.",
//   "Success is not in what you have, but who you are.",
//   "Difficulties in life are intended to make us better, not bitter.",
//   "Dream bigger. Do bigger.",
//   "Push yourself, because no one else is going to do it for you.",
//   "Great things never come from comfort zones.",
//   "Wake up with determination. Go to bed with satisfaction."
// ];

// const gradients = [
//   "linear-gradient(to right, #ff7e5f, #feb47b)",  
//   "linear-gradient(to right, #6a11cb, #2575fc)",  
//   "linear-gradient(to right, #11998e, #38ef7d)",  
//   "linear-gradient(to right, #fc5c7d, #6a82fb)",  
//   "linear-gradient(to right, #f7971e, #ffd200)",  
//   "linear-gradient(to right, #00c6ff, #0072ff)",  
//   "linear-gradient(to right, #f953c6, #b91d73)",  
//   "linear-gradient(to right, #ff9966, #ff5e62)",  
//   "linear-gradient(to right, #00b09b, #96c93d)",  
//   "linear-gradient(to right, #373b44, #4286f4)"   
// ];

// setInterval(() => {
//   const para = document.getElementById('quotes');
//   const box = document.getElementsByClassName('random')[0];

//   // Pick random quote & gradient
//   const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
//   const randomGradient = gradients[Math.floor(Math.random() * gradients.length)];

//   // Update text
//   para.innerHTML = randomQuote;

//   // Apply gradient to background
//   //box.style.background = randomGradient;

//   // If you want gradient text instead of solid color:
//   para.style.color = randomGradient;
// //   para.style.webkitBackgroundClip = "text";
// //   para.style.color = "transparent";

// }, 4000);
const quotes = [
  "The best way to get started is to quit talking and begin doing.",
  "Don’t let yesterday take up too much of today.",
  "It’s not whether you get knocked down, it’s whether you get up.",
  "If you are working on something exciting, it will keep you motivated.",
  "Success is not in what you have, but who you are.",
  "Difficulties in life are intended to make us better, not bitter.",
  "Dream bigger. Do bigger.",
  "Push yourself, because no one else is going to do it for you.",
  "Great things never come from comfort zones.",
  "Wake up with determination. Go to bed with satisfaction."
];

const colors = [
  "#ff7e5f", "#6a11cb", "#11998e", "#fc5c7d", "#f7971e",
  "#00c6ff", "#f953c6", "#ff5e62", "#00b09b", "#4286f4"
];

setInterval(() => {
  const para = document.getElementById('quotes');
  const box = document.getElementsByClassName('random')[0];

  // pick random quote and random color
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];

  // update text
  para.innerHTML = randomQuote;

  // change text color
  para.style.color = randomColor;

  // optional: also change box background to a light shade
  box.style.backgroundColor = "#f0f0f0";

}, 4000);
