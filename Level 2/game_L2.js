var canvas;
var context;
var interval = 1000/60;
var player1;
var ball;

canvas = document.getElementById("myCanvas");
context = canvas.getContext("2d");

// Create the rectangle and ball
player1 = new GameObject();
ball = new Ball();

// Rectangle speed
player1.vy = 0;

// Ball speed
ball.vx = 4;
ball.vy = 3;

function animate()
{
    // Clear Canvas
    context.clearRect(0, 0, canvas.width, canvas.height);

    //<--------------- Controls ---------------->

    if(w == true)
    {
        player1.vy = -5;
    }
    else if(s == true)
    {
        player1.vy = 5;
    }
    else
    {
        player1.vy = 0;
    }

    // Move the Player
    player1.move();

    // Top Boundary
    if(player1.y < 0)
    {
        player1.y = 0;
    }

    // Bottom Boundary
    if(player1.y + player1.height > canvas.height)
    {
        player1.y = canvas.height - player1.height;
    }

    //--------------- Ball ----------------

    ball.move();

    // Left and Right Walls
    if(ball.x - ball.width/2 < 0)
    {
        ball.vx = Math.abs(ball.vx);
    }

    if(ball.x + ball.width/2 > canvas.width)
    {
        ball.vx = -Math.abs(ball.vx);
    }

    // Top and Bottom Walls
    if(ball.y - ball.height/2 < 0)
    {
        ball.vy = Math.abs(ball.vy);
    }

    if(ball.y + ball.height/2 > canvas.height)
    {
        ball.vy = -Math.abs(ball.vy);
    }

    //--------------- Ball and Rectangle Collision ----------------

    if(ball.x - ball.width/2 < player1.x + player1.width &&
       ball.x + ball.width/2 > player1.x &&
       ball.y + ball.height/2 > player1.y &&
       ball.y - ball.height/2 < player1.y + player1.height &&
       ball.vx < 0)
    {
        ball.vx = Math.abs(ball.vx);
    }

    //--------------- Draw Objects ----------------

    player1.drawRect();
    ball.drawCircle();
}

var mainTimer = setInterval(animate, interval);