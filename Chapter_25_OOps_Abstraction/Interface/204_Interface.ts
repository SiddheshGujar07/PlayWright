interface Excetable
{

name:string;
run():void;
getStatus():string;

}

class TestCase implements Excetable
{


name:string;

constructor(name:string)
{
this.name=name;

}

run(): void {
console.log("Running Test Case: "+this.name);
}

getStatus(): string {
return "Test Case: " + this.name + " is running.";
}
}