class BankAccount {
 
    constructor( accountNumber,accountHolder,balance ){
        this.accountNumber=accountNumber;
        this.accountHolder=accountHolder;
        this.balance=balance;
    }


deposit(amount) {

    if(amount > 0){

        this.balance += amount;

        console.log(`${this.accountHolder}  deposited £${amount}.  New balance is: ${this.balance}`);
    
        } else {

            console.log("Deposit amount must be positive.");
        }

    }

withdraw(amount) {

if(amount <=0){
    console.log("Withdrawal amount must be positive.");
}
    else if( amount > this.balance){

        console.log(`Insufficient Funds. ${this.accountHolder} has only ${this.balance}.`);
    } else {
        this.balance-=amount;
        console.log(`${this.accountHolder} whithdrew £${amount}. New balance : ${this.balance}`);
    }
}

checkBalance() {
    console.log(`${this.accountHolder}'s balance : ${this.balance}`);
}
}
export default BankAccount;

