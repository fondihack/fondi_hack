// Style Tables
const styles = {
    1: {A:"🅰",B:"🅱",C:"🅲",D:"🅳",E:"🅴",F:"🅵",G:"🅶",H:"🅷",I:"🅸",J:"🅹",K:"🅺",L:"🅻",M:"🅼",N:"🅽",O:"🅾",P:"🅿",Q:"🆀",R:"🆁",S:"🆂",T:"🆃",U:"🆄",V:"🆅",W:"🆆",X:"🆇",Y:"🆈",Z:"🆉","0":"⓪","1":"➀","2":"➁","3":"➂","4":"➃","5":"➄","6":"➅","7":"➆","8":"➇","9":"➈"},
    2: {A:"🄰",B:"🄱",C:"🄲",D:"🄳",E:"🄴",F:"🄵",G:"🄶",H:"🄷",I:"🄸",J:"🄹",K:"🄺",L:"🄻",M:"🄼",N:"🄽",O:"🄾",P:"🄿",Q:"🅀",R:"🅁",S:"🅂",T:"🅃",U:"🅄",V:"🅅",W:"🅆",X:"🅇",Y:"🅈",Z:"🅉","0":"⓪","1":"①","2":"②","3":"③","4":"④","5":"⑤","6":"⑥","7":"⑦","8":"⑧","9":"⑨"},
    3: {A:"🅐",B:"🅑",C:"🅒",D:"🅓",E:"🅔",F:"🅕",G:"🅖",H:"🅗",I:"🅘",J:"🅙",K:"🅚",L:"🅛",M:"🅜",N:"🅝",O:"🅞",P:"🅟",Q:"🅠",R:"🅡",S:"🅢",T:"🅣",U:"🅤",V:"🅥",W:"🅦",X:"🅧",Y:"🅨",Z:"🅩","0":"⓿","1":"⓵","2":"⓶","3":"⓷","4":"⓸","5":"⓹","6":"⓺","7":"⓻","8":"⓼","9":"⓽"},
    4: {A:"Ⓐ",B:"Ⓑ",C:"Ⓒ",D:"Ⓓ",E:"Ⓔ",F:"Ⓕ",G:"Ⓖ",H:"Ⓗ",I:"Ⓘ",J:"Ⓙ",K:"Ⓚ",L:"Ⓛ",M:"Ⓜ",N:"Ⓝ",O:"Ⓞ",P:"Ⓟ",Q:"Ⓠ",R:"Ⓡ",S:"Ⓢ",T:"Ⓣ",U:"Ⓤ",V:"Ⓥ",W:"Ⓦ",X:"Ⓧ",Y:"Ⓨ",Z:"Ⓩ","0":"⓿","1":"❶","2":"❷","3":"❸","4":"❹","5":"❺","6":"❻","7":"❼","8":"❽","9":"❾"}
};

let currentStyle = 1;

function toggleMenu(){
    let m = document.getElementById("menuBox");
    m.style.display = (m.style.display==="flex")?"none":"flex";
}

function setStyle(n){
    currentStyle = n;
    toggleMenu();
    convert();
}

function convert(){
    let text = document.getElementById("input").value.toUpperCase();
    let result = "";
    for(let ch of text){
        result += styles[currentStyle][ch] || ch;
    }
    document.getElementById("output").value = result;
}

function copyOutput(){
    let t = document.getElementById("output");
    t.select();
    document.execCommand("copy");
}

// Join button logic
let totalJoin = 0;
let joined = false;
document.getElementById("joinBtn").addEventListener("click",function(){
    if(!joined){
        totalJoin++;
        document.getElementById("joinCount").innerText = totalJoin;
        joined = true;
        this.disabled = true;
        this.style.opacity = 0.6;
        this.style.cursor = "not-allowed";
    } else {
        alert("আপনি ইতিমধ্যে Join করেছেন!");
    }
});

// Copy examples
document.querySelectorAll(".copyBtnExample").forEach((btn, idx)=>{
    btn.addEventListener("click",()=>{
        let text = idx===0?document.getElementById("myText").innerText:document.getElementById("myText2").innerText;
        navigator.clipboard.writeText(text).then(()=>{
            btn.innerText='Copied!';
            setTimeout(()=>{btn.innerText='Copy'},1500);
        });
    });
});

// Name color list
const colors = ["#F00","#0F0","#00F","#FF0","#0FF","#F0F","#333","#777","#AAA","#F55","#5F5","#55F","#F80","#0F8","#08F","#F08"];

function updateList(){
    let name = document.getElementById("nameInput").value || "User";
    let container = document.getElementById("list");
    container.innerHTML = "";
    colors.forEach(c=>{
        let box = `
        <div class="item">
            <div style="display:flex;align-items:center;">
                <div class="circleColor" style="background:${c}"></div>
                <span>&lt;${c}&gt;${name}</span>
            </div>
            <button class="copyBtn" onclick="navigator.clipboard.writeText('<${c}>${name}')">Copy</button>
        </div>`;
        container.innerHTML += box;
    });
}