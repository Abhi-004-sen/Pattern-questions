/*
1 
0 1 
1 0 1 
0 1 0 1 
1 0 1 0 1 
*/
for(let i = 1; i<=5; i++){
      let row="";
      for(let j = i; j>=1 ; j--){
        row+=j%2+" ";    
      }
      console.log(row)
}