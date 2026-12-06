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