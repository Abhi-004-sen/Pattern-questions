/*
* * * * * * * * * * * 
*                   * 
*                   * 
*                   * 
*                   * 
*                   * 
*                   * 
*                   * 
*                   * 
*                   * 
* * * * * * * * * * * 
*/
for(let i=1; i<=11; i++){
      let row = "";
      for(let j=1; j<=11; j++){
            if(i==1 || j==1 || i==11 || j==11){
                  row += "* "
            }
            else{
                  row +="  "
            }
             
      }
      console.log(row)
     
}