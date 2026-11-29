var canvas;
var context;
var interval = 1000/60;
var player1;

canvas = document.getElementById("myCanvas");
context = canvas.getContext("2d");



player1 = new GameObject();

function animate()
{
    //clear the canvas
    context.clearRect(0, 0, canvas.width, canvas.height);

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

    player1.move();

    player1.drawRect();

}

//
var mainTimer = setInterval(animate, 1000 / 60);