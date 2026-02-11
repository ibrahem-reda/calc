const calculator = document.getElementById('calculator');
const displayArea = document.getElementById('displayArea');

// clear
function clear()
{
    displayArea.textContent = '';
}
// delete one value
function deleteOneValue()
{
    displayArea.textContent = displayArea.textContent.slice(0,-1)
}
// evaluate
function evaluate()
{
    try{
        let calculation = math.evaluate(displayArea.textContent);
        displayArea.textContent = Number(calculation);
    }catch(error){
        displayArea.textContent = 'Invalid operation';
        console.log(error)
    }
}
// add to display area (value)
function addToDisplayArea(value)
{
    displayArea.textContent += value;
}
// event
calculator.addEventListener('click',ev=>{
    if(ev.target.nodeName === 'BUTTON'){
        switch(ev.target.textContent){
            case 'C':
                clear();
                break;
            case 'del':
                deleteOneValue();
                break;
            case '=':
                    evaluate();
                break;
            default:
                addToDisplayArea(ev.target.textContent);
                break;
                
            }
        }
    })

