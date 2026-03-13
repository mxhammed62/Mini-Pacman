const canvas = document.getElementById('gameCanvas');
const kontext = canvas.getContext('2d');
const punktAnzeige = document.getElementById('scoreVal');
const blockGroesse = 20;
const lebenAnzeige= document.getElementById('lebenVal');
const gameOverScreen= document.getElementById('gameOverScreen');
let leben=3;
let spielAktiv= true;
let punktZahl = 0;

const spielfigur = {
    x: blockGroesse,
    y: blockGroesse,
    richtung: {x:0,y:0},
    geschwindigkeit:1.3
};

let karte = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,1,1,0,1,0,1,1,1,1,0,1,0,1,1,1,1,1,0,1,1,1,0,1],
    [1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,1],
    [1,0,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,0,1,1,1,1,1,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,0,1],
    [1,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,1],
    [1,0,1,0,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,0,1,0,1],
    [1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
];
canvas.width= karte[0].length * blockGroesse;
canvas.height = karte.length* blockGroesse;

let kopierteKarte= karte.map(zeile => [...zeile]);

function zeichneMap(){
    for(let zeile = 0;zeile<karte.length;zeile++){
        for(let spalte = 0;spalte<karte[zeile].length;spalte++){
            if(karte[zeile][spalte]=== 1){
                kontext.fillStyle = '#1919A6';
                kontext.fillRect(spalte*blockGroesse, zeile*blockGroesse, blockGroesse, blockGroesse);
            }else if(karte[zeile][spalte]=== 0){
                kontext.fillStyle="#ffb8ae";
                kontext.beginPath();
                kontext.arc((spalte*blockGroesse) + (blockGroesse/2), (zeile*blockGroesse)+ (blockGroesse/2),2,0,Math.PI*2);
                kontext.fill();
            }
        }
    }
}

function zeichneSpielfigur(){
    kontext.fillStyle= 'yellow';
    kontext.beginPath();
    kontext.arc(spielfigur.x + (blockGroesse/2), spielfigur.y + (blockGroesse/2), (blockGroesse/2)-3,0,Math.PI*2);
    kontext.fill();
}

function akutalisiere(){
    if(!spielAktiv) return;
    let naechstesX= spielfigur.x+ (spielfigur.richtung.x * spielfigur.geschwindigkeit);
    let naechstesY= spielfigur.y+ (spielfigur.richtung.y * spielfigur.geschwindigkeit);

    let gitterX= Math.floor((naechstesX+ (spielfigur.richtung.x > 0 ? blockGroesse -1 :0))/blockGroesse);
    let gitterY= Math.floor((naechstesY+ (spielfigur.richtung.y > 0 ? blockGroesse -1 :0))/blockGroesse);  
    
    if (karte [gitterY] && karte[gitterY][gitterX] ===1){
        leben-= 1;
        lebenAnzeige.innerText=leben;

        if(leben<=0){
            verliereSpiel();
        }else{
            spielfigur.x = blockGroesse;
            spielfigur.y = blockGroesse;
            spielfigur.richtung = {x:0, y:0};

            karte = kopierteKarte.map(zeile=> [...zeile]);
            punktZahl= 0;
            punktAnzeige.innerText= punktZahl;
        }
    }else{
        spielfigur.x= naechstesX;
        spielfigur.y= naechstesY;
    }

    let punktGitterX= Math.floor((spielfigur.x + blockGroesse/2)/ blockGroesse);
    let punktGitterY= Math.floor((spielfigur.y + blockGroesse/2) / blockGroesse);

    if(karte[punktGitterY] && karte[punktGitterY][punktGitterX] ===0){
        karte[punktGitterY][punktGitterX]=2;
        punktZahl +=10;
        punktAnzeige.innerText = punktZahl;
    }
}

function spielSchleife(){
    kontext.clearRect(0, 0,canvas.width, canvas.height);
    zeichneMap();
    zeichneSpielfigur();
    akutalisiere();
    requestAnimationFrame(spielSchleife);
}

function verliereSpiel(){
    spielAktiv =false;
    gameOverScreen.style.display='block';
    canvas.style.opacity='0.3';
}

window.addEventListener('keydown', (ereignis)=> {
    switch(ereignis.key){
        case 'ArrowUp':         spielfigur.richtung={x:0,y:-1}; break;
        case 'ArrowDown':       spielfigur.richtung={x:0,y:1}; break;
        case 'ArrowLeft':       spielfigur.richtung={x:-1,y:0}; break;
        case 'ArrowRight':      spielfigur.richtung={x:1,y:0}; break;
    }
});

spielSchleife();


