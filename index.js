import BankAccount from "./bankaccount.js";

const account1 = new BankAccount(1001, "Alice", 500);
const account2 = new BankAccount(1002, "Charlie", 300);


account1.checkBalance();
account1.deposit(300);
account1.withdraw(200);
account1.withdraw(1000);


account2.checkBalance();
account2.deposit(50);
account2.withdraw(25);


window.account1=account1;
window.account2=account2;

console.log("Banking System ready. Try using account1 or account2 in the console.");
