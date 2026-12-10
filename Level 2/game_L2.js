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
ball.reset = false;

// Rectangle speed
player1.vy = 0;

// Ball speed
ball.vx = -4;
ball.vy = 3;

function animate()
{
    // Clear Canvas
    context.clearRect(0, 0, canvas.width, canvas.height);

    //--------------- Player Controls ----------------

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

    // Move Player
    player1.move();

    // Keep Player Inside Canvas
    if(player1.y < 0)
    {
        player1.y = 0;
    }

    if(player1.y + player1.height > canvas.height)
    {
        player1.y = canvas.height - player1.height;
    }

    //--------------- Ball ----------------

    // Moves Ball
    ball.move();

    //Checks ball boundaries and resets the ball if it goes off screen  
    ball.boundingBox();

    if(ball.left() < player1.x + player1.width && ball.right() > player1.x && ball.bottom() > player1.y && ball.top() < player1.y + player1.height && ball.vx < 0)
    {
        ball.x = player1.x + player1.width + ball.width/2;
        ball.vx = Math.abs(ball.vx);
    }

    //--------------- Draw Objects ----------------

    // Draws Player
    player1.drawRect();

    // Draws Ball
    ball.drawCircle();
}

// Start the animation
var mainTimer = setInterval(animate, interval);