wrapper = document.querySelector('.wrapper');
screen = document.querySelector('.screen');

function checkBTN(value){
    switch (value){
        case 'C':
            clearNumbers();
            break;
        case 'DEL':
            deleteLastValue();
            break;
        case '=':
            calcResult();
            break;
        default:
            show(value);
    }
}

function deleteLastValue()
{
    let currentContent = screen.innerHTML;
    screen.innerHTML = currentContent.substring(0,currentContent.length-1)
}

function calcResult()
{
    try{
        let result = math.evaluate(screen.innerHTML);
        screen.innerHTML = result;
    } catch(error) {
        screen.innerHTML = 'ERROR! '
        console.error(error)
    }
}

function clearNumbers(){
    screen.innerHTML = '';
}


function show(value){
    screen.innerHTML += value;
}   
