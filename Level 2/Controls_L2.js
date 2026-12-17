    var w = false;
    var s = false;
    var up = false;
    var down = false;

    document.addEventListener("keydown", keyPressed);
    document.addEventListener("keyup", keyReleased);

    function keyPressed(e)
    {

        if(e.keyCode == 87)
        {
            w = true;
        }
    
        if(e.keyCode == 83)
        {
            s = true;
        }

        if(e.keyCode == 38)
        {
            up = true;
        }

        if(e.keyCode == 40)
        {
            down = true;
        }
    }

    function keyReleased(e)
    {

        if(e.keyCode == 87)
        {
            w = false;

        }
    
        if(e.keyCode == 83)
        {
            s = false;
        }

        if(e.keyCode == 38)
        {
            up = false;
        }

        if(e.keyCode == 40)
        {
            down = false;
        }
    }
  
