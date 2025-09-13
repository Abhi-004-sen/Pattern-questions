/*
   1 1 1 1 1
    2 2 2 2
     3 3 3
      4 4
       5
*/


 for(let i=1; i<=5; i++){
      let ans= "";
      let sp = "";

      for(let space = 5; space>=5-i; space--){
            sp+=" "
      }
      for(let j=5; j>=i; j--){
            ans+=" "+ i
      }
      console.log(sp+ans)

}