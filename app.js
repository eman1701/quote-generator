let quotes = ['I think, therefore I am.---(Rene Descartes)' , 
    'A masterpiece is born a masterpiece.---(Hyouka)' , 
    'Ignorance is bliss.---(Eman Imran)' , 
    'I may disagree with what you say, but I will defend to death your right to say it.---(Evelyn Beatrice Hall)' , 
    'History will be kind to me, for I intend to write it.---(Winston Churchill)' , 
    'Small things make perfection, but perfection is no small thing.---(Sir Henry Royce)' , 
    'The road to success and the road to failure are almost exactly the same.---(Colin R. Davis)' ,
    'Success usually comes to those who are too busy to be looking for it.---(Henry David)' ,
    'Do what is right, not what is easy nor what is popular.---(Roy T. Bennett)' , 
    'Be brave to stand for what you believe in even if you stand alone.---(Roy T. Bennett)' , 
    'Do not fear failure but rather fear not trying.---(Roy T. Bennett)' , 
    'Cry. Forgive. Learn. Move on. Let your tears water the seeds of your future happiness.---(Steve Maraboli)'
];

let quotesPara = document.getElementById("quotes");
let btn = document.getElementById("generate");

btn.onclick = () => {
    let randomQuote = Math.floor(Math.random() * quotes.length);
    quotesPara.textContent = quotes[randomQuote];
}