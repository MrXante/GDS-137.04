var canvas;
var context;
var interval = 1000/60;
var player;
var ball;
var score = 0;

canvas = document.getElementById("myCanvas");
context = canvas.getContext("2d");

// Create rectangle & ball
player = new GameObject();
ball = new Ball();

// Rectangle position
player.x = 250;
player.y = 550;

// Ball position
ball.x = 300;
ball.y = 350;

// Rectangle speed
player.vx = 0;
player.vy = 0;

// Ball speed
ball.vx = 8.5;
ball.vy = 0;

// Realistic bounce physics
var gravity = 0.05;
var bounceStrength = 0.80;

// Fixed point where string connects
var stringX = 300;
var stringY = 100;

function drawScore()
{
    context.fillStyle = "black";
    context.textAlign = "center";


    // Player Score
    context.font = "25px Arial";
    context.fillText("Score: " + score, 300, 30);
}

function animate()
{
    context.clearRect(0, 0, canvas.width, canvas.height);

    //--------------- Player Controls ----------------

    if(a == true)
    {
        player.vx = -5;
    }
    else if(d == true)
    {
        player.vx = 5;
    }
    else
    {
        player.vx = 0;
    }

    // Move Player
    player.move();

    // Keep Player Inside Canvas
    if(player.x < 0)
    {
        player.x = 0;
    }

    if(player.x + player.width > canvas.width)
    {
        player.x = canvas.width - player.width;
    }

    //--------------- Ball ----------------

    // Apply gravity
    ball.vy += gravity;
    ball.move();

    //--------------- Ball and Paddle Collision ----------------

   if(ball.vy > 0 &&
       ball.y + ball.width/2 >= player.y &&
       ball.y - ball.width/2 <= player.y + player.height &&
       ball.x + ball.width/2 > player.x &&
       ball.x - ball.width/2 < player.x + player.width)
    {
        // Increase score
        score++;

        // Find where the ball hits the paddle
        var hitPosition = ball.x - (player.x + player.width/2);

        // Normalize hit position
        var hitDirection = hitPosition / (player.width/2);

        // Move ball above paddle
        ball.y = player.y - ball.width/2;

        // Give ball upward velocity
        ball.vy = -7;

        // Left side of paddle
        if(hitDirection < -0.33)
        {
            ball.vx = -3;
        }

        // Middle of paddle
        else if(hitDirection <= 0.33)
        {
            ball.vx = 0;
        }

        // Right side of paddle
        else
        {
            ball.vx = 3;
        }
    }

   // Left wall
if(ball.x - ball.width/2 <= 0)
{
    ball.x = ball.width/2;
    ball.vx = Math.abs(ball.vx) * bounceStrength;
}

// Right wall
if(ball.x + ball.width/2 >= canvas.width)
{
    ball.x = canvas.width - ball.width/2;
    ball.vx = -Math.abs(ball.vx) * bounceStrength;
}

// Top wall
if(ball.y - ball.width/2 <= 0)
{
    ball.y = ball.width/2;
    ball.vy = Math.abs(ball.vy) * bounceStrength;
}

// Bottom wall
if(ball.y + ball.width/2 >= canvas.height)
{
    ball.y = canvas.height - ball.width/2;
    ball.vy = -Math.abs(ball.vy) * bounceStrength;
}

     //--------------- Draw String ----------------

    context.save();

    context.beginPath();

    // Connect ball to paddle
    context.moveTo(ball.x, ball.y);
    context.lineTo(player.x + player.width/2, player.y);

    context.strokeStyle = "black";
    context.lineWidth = 1;
    context.stroke();

    context.restore();

    //--------------- Draw Objects ----------------


    player.drawRect();

    ball.drawCircle();

     // Draws Scoreboard
    drawScore();
}

// Start animation
setInterval(animate, interval);
