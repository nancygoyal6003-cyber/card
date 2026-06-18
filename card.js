let img = document.getElementById("card-image");
let btn = document.getElementById("card-button");
let turn=0;
btn.addEventListener("click" , function(){
     console.log("button clicked");
     
     if(turn==0){
        img.src="https://plus.unsplash.com/premium_photo-1781186239757-208b51e281d8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxNnx8fGVufDB8fHx8fA%3D%3D"
        turn=1
    }
    else{
        img.src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80"
        turn=0
    }
  
})
