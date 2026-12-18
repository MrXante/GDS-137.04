
function GameObject()
{
    // Location of Player
    this.x = 285;
    this.y = 400;

    // Player Dimensions
    this.width = 150;
    this.height = 30;

    // Player color
    this.color = "#025b1b";

    this.vx = 0;
    this.vy = 0;

    // Draws Player
    this.drawRect = function()
    {
        context.save();

        context.fillStyle = this.color;
        context.fillRect(this.x, this.y, this.width, this.height);

        context.restore();
    }

    // Moves Player
    this.move = function()
    {
        this.x += this.vx;
        this.y += this.vy;
    }
}

function Ball()
{
    // Location of Ball
    this.x = canvas.width / 2;
    this.y = 200;

    // Ball Dimensions
    this.width = 30;
    this.height = 30;

    // Ball Velocity
    this.vx = 0;
    this.vy = 3;

    // Ball Color
    this.color = "#168ecf";

    // Draws Ball
    this.drawCircle = function()
    {
        context.save();

        context.beginPath();
        context.arc(this.x, this.y, this.width/2, 0, 2 * Math.PI, true);
        context.closePath();

        context.fillStyle = this.color;
        context.fill();

        context.restore();
    }

    // Moves Ball
    this.move = function()
    {
        this.x += this.vx;
        this.y += this.vy;
    }
}
