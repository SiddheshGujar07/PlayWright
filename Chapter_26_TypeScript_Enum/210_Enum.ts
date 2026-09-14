enum HTTMethod{

Geto="GET",
Posto="POST",
Puto="Put",
deleto="DELETE"


}

function sendRequest(method:HTTMethod,endpoint:string):void
{


console.log(method+""+endpoint+"200ok");    




}

sendRequest(HTTMethod.Geto,"/api/users");
sendRequest(HTTMethod.Posto,"/api/users");
