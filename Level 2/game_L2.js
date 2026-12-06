var canvas;
var context;
var interval = 1000/60;
var player1;

canvas = document.getElementById("myCanvas");
context = canvas.getContext("2d");

player1 = new GameObject();

function animate()
{
    // Clear the canvas
    context.clearRect(0, 0, canvas.width, canvas.height);

    // Player controls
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

    // Move the player
    player1.move();

    // Top boundary
    if(player1.y < 0)
    {
        player1.y = 0;
    }

    // Bottom boundary
    if(player1.y + player1.height > canvas.height)
    {
        player1.y = canvas.height - player1.height;
    }

    // Draw the rectangle
    player1.drawRect();
}

var mainTimer = setInterval(animate, interval);