updateView()
function updateView(){
    document.getElementById('main').innerHTML = /*HTML*/`
        <div>${drawHandlekurv()}</div>
        <div>Handlekurv totalpris: ${calculateTotal()}</div>
    `
}

function drawHandlekurv(){
    let html = '';
    for(let i = 0; i<handlekurv.length; i++){
        html += /*HTML*/`
        <div>Vare: ${handlekurv[i].navn}</div>
        `
    }
    return html;
}