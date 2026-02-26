const button = document.querySelector('.btn-button')
const side_bar = document.querySelector('.side-bar')
const content = document.querySelector('.content')
const background = document.querySelector('.background')

button.addEventListener('click', () =>{ 
    side_bar.classList.toggle('ativo')
    button.classList.toggle('ativo')
    content.classList.toggle('ativo')
    background.classList.toggle('ativo')
    document.body.style.backgroundColor = side_bar.classList.contains('ativo') ? '#34495e' : "#ecf0f1"
})

background.addEventListener('click', () =>{ 
    side_bar.classList.remove('ativo')
    button.classList.remove('ativo')
    content.classList.remove('ativo')
    background.classList.remove('ativo')
    document.body.style.backgroundColor = "#ecf0f1"
})