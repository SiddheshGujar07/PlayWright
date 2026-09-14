class Environment{


constructor(name="stagging",port=300)
{

this.name=name;
this.port=port;
    
}
 getURL()
 {
    return "http://"+this.name+":"+this.port;

 }


}

let env1=new Environment();
console.log(env1.getURL());
console.log(env1.name);
let env2=new Environment("production",8000);
console.log(env2.getURL());
    