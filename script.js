const canvas = document.querySelector(".canvas");
/** @type {CanvasRenderingContext2D} */
const ctx = canvas.getContext("2d");




let stars = [];
// dieu chinh so sao sang
for(let i = 0; i < 300 ; i++){
    stars.push({
        x: Math.floor(Math.random() * canvas.width),
        y: Math.floor(Math.random() * canvas.height),
        r: Math.random() * 0.8 + 0.2,
        angle: Math.random() * Math.PI * 2
    })
}


let meteors = [];

// dieu chinh so luong sao bang
for(let i = 0; i < 5; i++){
    meteors.push({
    x: Math.floor(Math.random() * canvas.width),
    y: Math.random() * canvas.height,
    r: 3,
    speed: 9,
    angle: Math.PI / 4,
    length: 60 
})
}

function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height)

    for(let star of stars){
       star.angle += 0.15;
       let brightness = (Math.sin(star.angle) + 1) / 2;
       ctx.globalAlpha = brightness;
      
      ctx.beginPath();
      ctx.fillStyle = "white";
      ctx.arc(star.x,star.y,star.r,0,Math.PI * 2)
      ctx.globalAlpha = 1;
      ctx.fill()
    }


    for(let meteor of meteors){
        meteor.x += Math.cos(meteor.angle) * meteor.speed;
        meteor.y += Math.sin(meteor.angle) * meteor.speed;

        if(meteor.x > canvas.width || meteor.y > canvas.height){
            meteor.x = Math.random()  * canvas.width;
            meteor.y = Math.random() * canvas.height;

            meteor.speed = 6 + Math.random() * 4;
            meteor.angle = Math.PI / 4 + (Math.random() - 0.5 ) * 0.3
       
        }

        ctx.beginPath();
        ctx.fillStyle = " white";
        ctx.arc(meteor.x,meteor.y,meteor.r,0,Math.PI * 2);
        ctx.fill();
        
        let gradient = ctx.createLinearGradient(meteor.x - Math.cos(meteor.angle) * meteor.length,
    meteor.y - Math.sin(meteor.angle) * meteor.length,
    meteor.x,
    meteor.y
)
        gradient.addColorStop(0, "rgba(255,255,255,0");
        gradient.addColorStop(0.6,"rgba(255,255,255,0.3");
        gradient.addColorStop(1,"white")
        ctx.shadowBlur =15;
        ctx.shadowColor = "white"


        ctx.beginPath();
        ctx.moveTo(
            meteor.x,
            meteor.y,
        )
        ctx.lineTo(
            meteor.x - meteor.length,
            meteor.y - meteor.length,
        )
        ctx.strokeStyle = gradient
        ctx.lineWidth = 2;
        ctx.stroke()
 

    }

    requestAnimationFrame(draw)
}

draw()









