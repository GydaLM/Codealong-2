calculateTotal()
function calculateTotal(){
    let total = 0;
    for(let i=0; i<handlekurv.length; i++){
        console.log('Pris?:', handlekurv[i].pris);
        console.log('Mengde:', handlekurv[i].mengde);
        total += handlekurv[i].pris * handlekurv[i].mengde;
        console.log('total pris?:', total);
    }
    return total;
}

function removeItem(){
    handlekurv.splice(3, 1);
    updateView()
}