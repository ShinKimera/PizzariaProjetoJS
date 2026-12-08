alert("Bem vindo à Freddy Fazbear Pizza Delivery! Receba sua pizza quentinha bem na porta de sua residência!")

function fazerpedido(){
   let total=0;

   let tamanho=prompt("Escolha o tamanho da pizza:")

   switch(tamanho){
    case "Média":
        total += 2
        break;

    case "Grande":
        total += 12
        break;
    
    case "Familia":
        total += 22
        break;
    default:
        alert("Tamanho é inválido! O pedido será cancelado.")
        return;
   }

   let sabor=prompt("Escolha o sabor da sua pizza:")
   switch(sabor){
    case("Pepperonni"):
        total += 48
        break;
    
    case("Champignon"):
        total += 44
        break;
        
    case("Vegetariana"):
        total += 30
        break;
    
    case("Atum"):
        total += 33
        break;
    
    default:
        alert("Sabor inválido! O pedido será cancelado.")
   } 
   
   let querRefri = confirm("Deseja adicionar refrigerante?")
   if(querRefri){
    total += 8;
   }

   let querBorda = confirm("Deseja adicionar borda recheada?")
   if(querBorda){
    total += 10
   }

   let pagamento = prompt("Qual será a forma de pagamento?")

   switch(pagamento){
    case("Pix"):
        total = total * 0.90;
        break;
    
    case("Dinheiro"):
        total = total * 0.05;
        break;
    case("Crédito"):
        total = total * 1.03;
        break;
    
    case("Débito"):
        break;
    
    default:
        alert("Forma de pagamento inválida! O pedido será cancelado.")
        return;
   }

   let entrega = confirm("A entrega será em domicílio?(Adiciona R$10,00)")
   if(entrega){
        total += 10;
   }
   alert("O pedido foi finalizado com sucesso! O total é de " + total)
}