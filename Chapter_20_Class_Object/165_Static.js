class TestRunner{


static totalTests=0;
static passcount=0;
 constructor(name,passed)
 {


  this.name=name;
  TestRunner.totalTests++
  if (passed)
  {
    TestRunner.passcount++
  }



 }


}

let t1=new TestRunner ("loginTest",true);
let t2 = new TestRunner("signTest", false);
let t3 = new TestRunner("dashboardTest", true);
let t4 = new TestRunner("supportTest", true);

console.log(TestRunner.totalTests);
console.log(TestRunner.passcount);
console.log(t3.name);
