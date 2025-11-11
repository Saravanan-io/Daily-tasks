const reverse=(string)=>{
let store="";
for(let i=string.length-1;i>=0;i--){
     store+=string[i];
}
return store;
}
const findmax=(maxnum)=>{
     let max=maxnum[0];
     for(let i=0;i<maxnum.length;i++){
          if(maxnum[i]>max){
               max=maxnum[i];
          }
     }
return max;
}
const vowels=(str)=>{
     let count=0;
     const vowels=["a","e","i","o","u","A","E","I","O","U"];
   for(let i=0;i<=str.length;i++){
     for(let j=0;j<=vowels.length;j++){
          if(str[i]===vowels[j]){
               count++
          }
     }
   }
   return count;
}
export default reverse;
export {findmax,vowels};