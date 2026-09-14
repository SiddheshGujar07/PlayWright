// Private Fields (#) — Hidden Data
// PUBIC Fields 

class Credentials
{

#apikaey;
user;
constructor(user,key)
{


this.user=user;
this.#apikaey=key;


}

//Custom made function by us.

siddheshauthheader()
{

return "Bearer" + this.#apikaey;


}


}

let cred=new Credentials("admin", "scret_key_1234");
console.log(cred.apikey);
console.log(cred.user);