let btn = document.querySelector(".btn");
let quote = document.querySelector(".quote");
let person = document.querySelector(".person");

const quotes = [
  {
    quote: "With great powers come great responsibilities",
    person: "Uncle ben",
  },
  {
    quote: "The way to get started is to quit talking and begin doing.",
    person: " Walt Disney",
  },
  {
    quote:
      "Success is walking from failure to failure with no loss of enthusiasm.",
    person: "Winston Churchill",
  },
  {
    quote:
      "If your actions inspire others to dream more, learn more, do more and become more, you are a leader.",
    person: "John Quincy Adams",
  },
  {
    quote: "The secret of success is to do the common thing uncommonly well.",
    person: "John D. Rockefeller",
  },
  {
    quote: "Be yourself; everyone else is already taken.",
    person: "Oscar Wilde",
  },
  {
    quote:
      "The people who are crazy enough to think they can change the world are the ones who do.",
    person: "Steve Jobs",
  },
  {
    quote:
      "Some people want it to happen, some wish it would happen, others make it happen.",
    person: "Michael Jordan",
  },
  {
    quote: "You are never too old to set another goal or to dream a new dream.",
    person: "C.S. Lewis",
  },
  // On Life & Perspective
  {
    quote: "Be yourself; everyone else is already taken.",
    person: "Oscar Wilde",
  },
  {
    quote:
      "Life is like riding a bicycle. To keep your balance, you must keep moving.",
    person: "Albert Einstein",
  },
  {
    quote: "The unexamined life is not worth living.",
    person: "Socrates",
  },
  {
    quote: "If you look at what you have in life, you'll always have more.",
    person: "Oprah Winfrey",
  },
  // On Education & Knowledge
  {
    quote:
      "Education is the passport to the future, for tomorrow belongs to those who prepare for it today.",
    person: "Malcolm X",
  },
  {
    quote: "An investment in knowledge pays the best interest.",
    person: "Benjamin Franklin",
  },
  {
    quote:
      "Education is the most powerful weapon which you can use to change the world.",
    person: "Nelson Mandela",
  },
  // On Resilience & Courage
  {
    quote:
      "The greatest glory in living lies not in never falling, but in rising every time we fall.",
    person: "Nelson Mandela",
  },
  {
    quote: "It is never too late to be what you might have been.",
    person: "George Eliot",
  },
  {
    quote: "The only thing we have to fear is fear itself.",
    person: "Franklin D. Roosevelt",
  },
  {
    quote: "No one can make you feel inferior without your consent.",
    person: "Eleanor Roosevelt",
  },
];

btn.addEventListener("click", function () {
  let random = Math.floor(Math.random() * quotes.length);

  quote.innerText = quotes[random].quote;
  person.innerText = quotes[random].person;
});
