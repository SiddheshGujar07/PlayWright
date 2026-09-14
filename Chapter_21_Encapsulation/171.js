class ICICI{

#balance

constructor(name,balance){
    this.#balance = balance;
    this.name=name;
}   

getBalance(){
    return this.#balance;

}
 setBalance(balance,isCashier)
 {
 if (isCashier)
 {
    this.#balance=balance;
 }
 else
 {
    console.log("You are not authorized to change the balance");
 }

}
}
let siddhesh=new ICICI("Siddhesh",10000);
console.log(siddhesh.getBalance());///10000
siddhesh.setBalance(20000,false);
console.log(siddhesh.getBalance());///10000
siddhesh.setBalance(20000,true);
console.log(siddhesh.getBalance());///20000 

let siddhesh_father=new ICICI("Siddhesh Father",100000);
console.log(siddhesh_father.getBalance());
siddhesh_father.setBalance(300000,true);
console.log(siddhesh_father.getBalance());




