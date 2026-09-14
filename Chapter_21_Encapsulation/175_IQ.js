class User{

constructor(name)
{
this.name=name;

}

greet()
{
    console.log("Hello "+this.name);
}

}

let u1=new User("Siddhesh");
let u2=new User("Siddhesh Father");
u1.greet();
u2.greet();