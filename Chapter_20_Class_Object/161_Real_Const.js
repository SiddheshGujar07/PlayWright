class Testcase
{
constructor(name,status,priority)
{

this.name=name;
this.status=status;
this.priority=priority;
}

display()
{

   console.log(this.name+ "->"+this.status+"->"+this.priority); 
}

}

let login_test_ref=new Testcase("Login Test","PASS","P0");
let signup_test_ref=new Testcase ("Signup Test","FAIL","P1");

login_test_ref.display();
signup_test_ref.display();