    // Interface are used in API Testing

    interface ApiResponse {

    statuscode: number;
    body: string;
    headers?: object;/////Optional may rakha hai
    responseTime: number;


    }

    let responseData:ApiResponse = {

        statuscode: 200,
        body: "Success",
        responseTime: 150



    }

    console.log("Status:",responseData.statuscode);
    console.log("Body:",responseData.body);
    console.log("Response Time:",responseData.responseTime);

    let responseData2: ApiResponse = {
        statuscode:200,
        body: "{}",
        headers: {},
        responseTime: 200
    }
    console.log("Status:",responseData2.statuscode);
    console.log("Body:",responseData2.body);
    console.log("Headers:",responseData2.headers);
    console.log("Response Time:",responseData2.responseTime);