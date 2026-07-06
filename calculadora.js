const main= document.querySelector('main');
const root= document.querySelector(':root');
const input = document.getElementById('input');
const resultInput = document.getElementById('result');

//caracteres permitidos 

const allowedKeys = ["(", ")", "/", "*", "-", "+", "9", "8", "7", "6", "5", "4", "3", "2", "1", "0", ".", "%", " "]

document.querySelectorAll('.charKey').forEach(function(charKeyBtn){
 charKeyBtn.addEventListener('click', function(){
   
   //Guarda o valor do botão que foi clicado
   //  e adiciona esse valor ao conteúdo do input
    const value= charKeyBtn.dataset.value
    //adicionar esse valor ao conteúdo que já existe no input 
    input.value += value 
 })
})

document.getElementById('clear').addEventListener('click', function (){
    input.value = ''
    input.focus()

})

// vamos adicionar um evento na tecla pressionada para que seja
//  apenas as que estão na lista de permitidas, 
// caso contrário não será digitado nada no input  
input.addEventListener('keydown', function (ev){
  ev.preventDefault()
  if (allowedKeys.includes(ev.key)){
    input.value += ev.key
    return
    }
    if(ev.key === 'Backspace'){
        input.value = input.value.slice(0, -1)
    }
    if(ev.key === 'Enter'){
        calculate()
    }

})

document.getElementById('equal').addEventListener('click', calculate)
function calculate(){

    resultInput.value='Error'
    resultInput.classList.add('error')

    const result= eval(input.value)
    resultInput.value= result

    resultInput.classList.remove('error')
}

document.getElementById('copyToClipboard').addEventListener('click', function(ev){
const button= ev.currentTarget

navigator.clipboard.writeText(resultInput.value)
button.innerText= 'Copied!'
button.classList.add('success')

setTimeout(function(){
    button.innerText= 'Copy'
    button.classList.remove('success')
}, 1500)
})
document.getElementById('themeSwitcher').addEventListener('click' ,  function(){
    if(main.dataset.theme === 'dark'){
        root.style.setProperty('--bg-color', '#f1f5f9')
        root.style.setProperty('--boder-color', '#aaa')
        root.style.setProperty('--font-color', '#212529')
        root.style.setProperty('--primary-color', '#26834a')
        main.dataset.theme= 'light'
    }
    
    else{
        root.style.setProperty('--bg-color', '#212529')
        root.style.setProperty('--boder-color', '#666')
        root.style.setProperty('--font-color', '#f1f5f9')
        root.style.setProperty('--primary-color', '#4dff91')
        main.dataset.theme= 'dark'
    }
})