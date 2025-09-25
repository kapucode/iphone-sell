// Variáveis e seleções DOM 
const buttons = document.querySelectorAll("#image-picker li")
const image = document.querySelector("#product-image")

// Evento: clique nos botões de cor
buttons.forEach(btn => {
  // Adicionando evento
  btn.addEventListener("click", (e) => {
      // Remover seleção de todos os botões
      buttons.forEach((button) => button.querySelector(".color").classList.remove('selected'))
      
      // Variáveis
      const clickedButton = e.target
      const id = clickedButton.getAttribute('id')
      
      // Adicionar seleção no botão clicado
      clickedButton.querySelector('.color').classList.add('selected')
      
      // Alterar imagem com base no ID do botão
      image.classList.add('changing') // Transição entrada
      image.setAttribute('src', `images/iphone_${id}.jpg`)
      setTimeout(() => {
        image.classList.remove('changing') // Transição saída 
      }, 200);
      
    })
})