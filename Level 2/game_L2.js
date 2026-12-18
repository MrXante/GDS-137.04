var canvas;
var context;
var interval = 1000/60;
var player1;
var player2;
var p1Wins = 0;
var p2Wins = 0;
var ball;
var img = new Image();
img.src = "Images/flair-ball.png";

canvas = document.getElementById("myCanvas");
context = canvas.getContext("2d");

// Create the rectangle and ball
player1 = new GameObject();
player2 = new GameObject2();
ball = new Ball();
ball.reset = false;

// Rectangle speed
player1.vy = 0;
player2.vy = 0;

// Ball speed
ball.vx = -4;
ball.vy = 3;

// Draw Scoreboard
function drawScore()
{
    context.fillStyle = "black";
    context.textAlign = "center";

    // Player Titles
    context.font = "20px Arial";
    context.fillText("Player 1", 200, 30);
    context.fillText("Player 2", 400, 30);

    // Player Scores
    context.font = "25px Arial";
    context.fillText(p1Wins, 200, 65);
    context.fillText(p2Wins, 400, 65);
}

function animate()
{
    // Clear Canvas
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.save();

    //--------------- Net ----------------
    context.strokeStyle = "pink";
    context.beginPath();
    context.moveTo(canvas.width/2, 0);
    context.lineTo(canvas.width/2, canvas.height);
    context.closePath();
    context.lineWidth = 5;
    context.stroke();
    context.restore();

    //--------------- Player1 Controls ----------------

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
    
    //--------------- Player2 Controls ----------------

    if(up == true)
    {
        player2.vy = -5;
    }
    else if(down == true)
    {
        player2.vy = 5;
    }
    else
    {
        player2.vy = 0;
    }

    // Move Player
    player2.move();

    // Keep Player Inside Canvas
    if(player2.y < 0)
    {
        player2.y = 0;
    }

    if(player2.y + player2.height > canvas.height)
    {
        player2.y = canvas.height - player2.height;
    }

    //--------------- Ball ----------------

    // Moves Ball
    ball.move();

    //Checks ball boundaries and resets the ball if it goes off screen  
    ball.boundingBox();

   
// Check if ball hits the player1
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

// Check if ball hits the player2
if(ball.right() >= player2.x && ball.left() <= player2.x + player2.width && ball.bottom() > player2.y &&ball.top() < player2.y + player2.height &&
   ball.vx > 0)
{
    var third = player2.height / 3;
    var hitPosition = ball.y - player2.y;

    var speed = Math.sqrt(ball.vx * ball.vx + ball.vy * ball.vy);
    var diagonalSpeed = speed / Math.sqrt(2);

    // Move ball outside the paddle
    ball.x = player2.x - ball.width/2;

    // TOP THIRD
    if(hitPosition < third)
    {
        ball.vx = -diagonalSpeed;
        ball.vy = -diagonalSpeed;
    }

    // MIDDLE THIRD
    else if(hitPosition < third * 2)
    {
        ball.vx = -speed;
    }

    // LOWER THIRD
    else
    {
        ball.vx = -diagonalSpeed;
        ball.vy = diagonalSpeed;
    }
}

    //--------------- Draw Objects ----------------

    // Draws Scoreboard
    drawScore();

    // Draws Player
    player1.drawRect();

    // Draws Player2
    player2.drawRect();

    context.drawImage(img, ball.x - ball.width / 2, ball.y - ball.height / 2, ball.width, ball.height);
    if(img.complete && img.naturalWidth > 0)
    {
        context.drawImage(img, ball.x - ball.width / 2, ball.y - ball.height / 2, 50, 50);
    }
}

// Start the animation
var mainTimer = setInterval(animate, interval);