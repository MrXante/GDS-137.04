function GameObject()
{
    // Location of Player
    this.x = 20;
    this.y = 300;

    // Player Dimensions
    this.width = 30;
    this.height = 150;

    // Player color
    this.color = "#0e9999";

    this.vx = 0;
    this.vy = 0;

    //Draws Player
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

function GameObject2()
{
    // Location of Player
    this.x = canvas.width - 50;
    this.y = canvas.height / 2 - 75;

    // Player Dimensions
    this.width = 30;
    this.height = 150;

    // Player color
    this.color = "#0e1c99";

    this.vx = 0;
    this.vy = 0;

    //Draws Player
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
{ //Location of Ball
    this.x = canvas.width / 2;
    this.y = canvas.height / 2;

    //Ball Dimensions
    this.width = 30;
    this.height = 30;

    //Ball Velocity on Axis
    this.vx = -4;
    this.vy = 0;

    //Ball Color
    this.color = "#6d48b2";

    this.top = function()
    {
        return this.y - this.height/2;
    }

    // Bottom Boundary
    this.bottom = function()
    {
        return this.y + this.height/2;
    }

    // Left Boundary
    this.left = function()
    {
        return this.x - this.width/2;
    }

    // Right Boundary
    this.right = function()
    {
        return this.x + this.width/2;
    }

    // Check canvas boundaries
    this.boundingBox = function()
    {
    // Check if ball completely leaves left side
        if(this.x + this.width/2 < 0)
        {
            this.x = canvas.width/2;
            this.y = canvas.height/2;

            this.vx = 4;
            this.vy = 0;
        }

        // Right wall
        if(this.x - this.width/2 > canvas.width)
        {
            this.x = canvas.width/2;
            this.y = canvas.height/2;

            this.vx = -4;
            this.vy = 0;
        }

        // Top wall
        if(this.y - this.height/2 < 0)
        {
            this.y = this.height/2;
            this.vy = Math.abs(this.vy);
        }

        // Bottom wall
        if(this.y + this.height/2 > canvas.height)
        {
            this.y = canvas.height - this.height/2;
            this.vy = -Math.abs(this.vy);
        }
    }

    this.paddleCollision = function(player)
{
    // Check if ball touches paddle
    if(this.right() > player.x &&
       this.left() < player.x + player.width &&
       this.bottom() > player.y &&
       this.top() < player.y + player.height)
    {
        // Left paddle collision
        if(player.x < canvas.width / 2 && this.vx < 0)
        {
            this.vx = Math.abs(this.vx);

            // Move ball outside paddle
            this.x = player.x + player.width + this.width/2;
        }

        // Right paddle collision
        if(player.x > canvas.width / 2 && this.vx > 0)
        {
            this.vx = -Math.abs(this.vx);

            // Move ball outside paddle
            this.x = player.x - this.width/2;
        }
    }
}
    

    //Draws Ball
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

    //Changes the Ball Position
    this.move = function()
    {
        this.x += this.vx;
        this.y += this.vy;
    }
}