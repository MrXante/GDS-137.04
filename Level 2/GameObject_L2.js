function GameObject()
{
    // Location of the player
    this.x = 20;
    this.y = 300;

    // Player dimensions
    this.width = 30;
    this.height = 100;

    // Player color
    this.color = "#0e9999";

    this.vx = 0;
    this.vy = 0;

    this.drawRect = function()
    {
        context.save();

        context.fillStyle = this.color;
        context.fillRect(this.x, this.y, this.width, this.height);

        context.restore();
    }

    this.move = function()
    {
        this.x += this.vx;
        this.y += this.vy;
    }
}

function Ball()
{ //location of the player
    this.x = canvas.width / 2;
    this.y = canvas.height / 2;

    //player dimensions
    this.width = 100;
    this.height = 100;

    //player speed/velocity on each axis
    this.vx = 0;
    this.vy = 0;

    //player color
    this.color = "#570be5";

    //draws player on screen
    this.drawCircle = function()
    {
        context.save();
            context.beginPath();
            context.arc(this.x, this.y, this.width / 2, 0, 360 * Math.PI / 180, true);
            context.closePath();
            context.fillStyle = this.color;
            context.fill();
        context.restore();
    }

    //changes the player position
    this.move = function()
    {
        this.x += this.vx;
        this.y += this.vy;
    }
}