const notes=[12,8,15,17,9,14,19];
function moyenne(){
    const total=notes.reduce(function(acc,valeur){
        return acc+valeur;
    },0)
    return total/notes.length;
}
 const a=notes.filter(n=>n>=10);
const afficher=()=>console.log("Notes valide: "+a+ ", Moyenne:"+ moyenne());
