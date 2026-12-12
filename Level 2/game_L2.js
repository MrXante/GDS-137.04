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

   
// Check if ball hits the paddle
if(ball.left() < player1.x + player1.width && ball.right() > player1.x && ball.bottom() > player1.y && ball.top() < player1.y + player1.height && ball.vx < 0)
{
    
    var third = player1.height / 3; // Divide paddle into three sections
    var hitPosition = ball.y - player1.y; // Find where the center of the ball hits
    var speed = Math.sqrt(ball.vx * ball.vx + ball.vy * ball.vy); // Calculate current ball speed
    var diagonalSpeed = speed / Math.sqrt(2); // Calculate 45 degree speed

    // Move ball outside the paddle
    ball.x = player1.x + player1.width + ball.width/2;

    // TOP THIRD
    if(hitPosition < third)
    {
        ball.vx = diagonalSpeed;
        ball.vy = -diagonalSpeed;
    }

    // MIDDLE THIRD
    else if(hitPosition < third * 2)
    {
        ball.vx = Math.abs(ball.vx);
    }

    // LOWER THIRD
    else
    {
        ball.vx = diagonalSpeed;
        ball.vy = diagonalSpeed;
    }
}

    //--------------- Draw Objects ----------------

    // Draws Player
    player1.drawRect();

    // Draws Ball
    ball.drawCircle();
}

// Start the animation
var mainTimer = setInterval(animate, interval);