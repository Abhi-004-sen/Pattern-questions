  /* 1
    2 2
   3 3 3
  4 4 4 4
 5 5 5 5 5
 */


for(let i=1; i<=5; i++){
      let ans= "";
      let sp = "";

      for(let space = 1; space<=5-i; space++){
            sp+=" "
      }
      for(let j=1; j<=i; j++){
            ans+=" "+ i
      }
      console.log(sp+ans)
}
