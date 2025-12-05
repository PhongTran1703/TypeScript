const menu = [
    { name: "Margherita Pizza", price: 8.99 },
    { name: "Pepperoni Pizza", price: 8.99 },
    { name: "Hawaiian Pizza", price: 8.99 },
    { name: "Veggie Pizza", price: 8.99 },
    
]

let cashInRegister = 100
let orderId = 1
const oderQueue = []

function addNewPizza(pizzaObj){
    menu.push(pizzaObj)
}

function placeOrder(pizzaNmae) {
    const selectedPizza = menu.find(pizzaObj => pizzaObj.name === pizzaName)
    cashInRegister += selectedPizza.price
    const newOrder = { id:nextOrderId++, pizza: selectedPizza, status: "ordered" }
    oderQueue.push(newOrder)
    return newOrder
}

function completeOrder(orderId){
    const order = orderQueue.find(order => order.id === orderId)
    order.status = "completed"
    return order
}

addNewPizza({ name: "Chicken Bacon Ranch", cost: 12})
addNewPizza({ name: "BBQ chicken", cost: 12})
addNewPizza({ name: "Spicy sausage", cost: 11})

placeOrder("Chicken Bacon Ranch")
completeOrder("1")

console.log("Menu:", menu)
console.log("Cash in register:", cashInRegister)
console.log("Order queue:", orderQueue )