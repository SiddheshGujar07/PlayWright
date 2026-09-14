class Animal{


constructor(name){
    this.name = name; 
}

eat(){

        console.log(this.name + " is eating");
    }
    sleep()
     {
        console.log(this.name + " is sleeping"); ///this is a method of the Animal class
    }
    foo(){
        console.log("Foo Called!");
    }
}


class Dog extends Animal{
    
    
    constructor(name, breed)
    {
        super(name);//It is used to call the constructor of the parent class
        this.breed = breed;
    }

    bark(){

        super.foo();//It is used to call the method of the parent class
        console.log(this.name + " is barking");
    }


}

let dog = new Dog("Tommy", "Labrador");
dog.eat();//It is used to call the method of the parent class
dog.sleep();
dog.bark();