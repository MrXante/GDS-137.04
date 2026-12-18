    var a = false;
    var d = false;

    document.addEventListener("keydown", keyPressed);
    document.addEventListener("keyup", keyReleased);

    function keyPressed(e)
    {
        if(e.keyCode == 65)
        {
            a = true;
        }
    
        if(e.keyCode == 68)
        {
            d = true;
        }

    }

    function keyReleased(e)
    {
        if(e.keyCode == 65)
        {
            a = false;

        }
    
        if(e.keyCode == 68)
        {
            d = false;
        }
    }
  
