class className{
    constructor(name, age, city){
        this.name = name;
        this.age = age;
        this.city = city
    }
    method(){
        return `Hello!, My Name is ${this.name} and I am ${this.age} years old. Currently , I am living in ${this.city}, Gandhinagar`
    }
}

let className1 = new className("Adarsh Anand", 18, "Kalol")
let className2 = new className("Yuzi Itadori", 18, "Tokyo")
console.log(className1, className2)
console.log()

class Product{
    constructor(name, price){
        this.name = name;
        this.price = price
    }
    displayDetails(){
        console.log(`The Product Name is ${this.name} adn its price is ₹${this.price}`)
    }
}
let product_1 = new Product("Laptop", 120000)
console.log(product_1)
product_1.displayDetails()

class book{
    constructor(price,discountPercent){
        this.price = price;
        this.discount = discountPercent
    }
    applyDiscount(){
        return `The Price After Discount is ₹${this.price-(this.price*this.discount)/100}/-`
    }
}
let book1 = new book(500,12)
let book2 = new book(800,5)
console.log(book1.applyDiscount())
console.log(book2.applyDiscount())

class bank{
    constructor(deposit,withdrawl,checkBalance){
        this.deposit = deposit;
        this.withdrawl = withdrawl;
        this.checkBalance = checkBalance
    }
    accountHolder(){
        return `The Deposit Amount is ₹${this.deposit}\nThe Withdrawl Amount is ₹${this.withdrawl}\nThe Balance in Account is ₹${this.checkBalance}`

    }

}
let stats1 = new bank(12000,2000,34567)
console.log(stats1.accountHolder())
class Bank {
    constructor(accountHolder, accountMoney) {
        this.accountHolder = accountHolder;
        this.balance = accountMoney;
    }
    deposit(amount) {
        if (amount <= 0) {return "Invalid deposit amount!";}
        this.balance += amount;
    }
    withdraw(amount) {
        if (amount <= 0) {return "Invalid withdrawl amount!";}
        if (amount > this.balance) {return "Insufficient balance!";}
        this.balance -= amount;
    }
    checkBalance() {
        return `Current Balance: ₹${this.balance}`;
    }
    accountDetails() {
        return `Account Holder: ${this.accountHolder}\n${this.checkBalance()}`;
    }
}
let account1 = new Bank("Adarsh Anand", 34567);
console.log(account1.deposit(12000));
console.log(account1.withdraw(12000));
console.log(account1.checkBalance());
console.log(account1.accountDetails());
// Inheeritence
class user extends Bank{}
let u1 = new user("Naman",20000)
console.log(u1.deposit(15765));
console.log(u1.withdraw(1175));
console.log(u1.checkBalance());
console.log(u1.accountDetails());

class user extends Bank{
    constructor(accountHolder,accountMoney,message){
        super(accountHolder,accountMoney)
        this.message = message
    }
    
}
let u2 = new user("Arnav",67540,"Always feel free to contact if any problem occurs")
console.log(u2.deposit(16000));
console.log(u2.withdraw(2000));
console.log(u2.checkBalance());
console.log(u2.accountDetails());

