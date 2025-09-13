/*
         1
       2 1
     3 2 1
   4 3 2 1
 5 4 3 2 1
 */
for(let i=1; i<=5; i++){
      let row = "";
      for(let j=5; j>=1; j--){
            if(i<=j-1){
               row +="  ";
            }
            else{
                  row+=" "+j ;
            }
      }
      console.log(row)
}