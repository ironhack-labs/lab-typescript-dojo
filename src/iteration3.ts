//
// Iteration 3 | Classes
//

class BankAccount {
  balance: number = 0;
  accountHolder: string;

  constructor(accountHolder: string) {
    this.accountHolder = accountHolder;
  }

  getBalance(): number {
    return this.balance;
  }

  deposit(amount: number): number | string {
    return amount <= 0
      ? "Please provide a valid amount."
      : (this.balance += amount);
  }

  withdraw(amount: number): number | string {
    return amount <= 0
      ? "Please provide a valid amount."
      : amount > this.balance
        ? "Insufficient funds."
        : (this.balance -= amount);
  }

}
