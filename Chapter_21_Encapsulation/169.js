class Person{
//hide your child

#child1;
#child2;
//private

constructor(name,ch1,ch2)
{

this.name=name;
this.#child1=ch1;
this.#child2=ch2;

}

getchild()
{
    return this.#child1;
}

setchild1(changed_name)
{

    this.#child1=changed_name;

}


}

let p=new Person("Siddhesh","Shahajee","Yogesh");
{
        console.log(p.child1); 
    console.log(p.getchild1);

    p.setchild1("Vinod");
    console.log(p.getchild1());






}