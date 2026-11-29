    var w = false;
    var s = false;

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
    }
  
