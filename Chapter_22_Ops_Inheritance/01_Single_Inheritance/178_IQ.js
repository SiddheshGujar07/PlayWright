class BaseTest {
setUp() {

console.log("Base:opening the browser");

}
}

class APITest extends BaseTest {
setUp() {
console.log("APITest: open browser");
super.setUp();
console.log("APITest: login to the application");

}
}

let test = new APITest();
test.setUp();

