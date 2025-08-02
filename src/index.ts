import path from 'path'; // For file path operations.
import * as grpc from '@grpc/grpc-js';
import { GrpcObject, ServiceClientConstructor } from "@grpc/grpc-js" // Specific gRPC types.
import * as protoLoader from '@grpc/proto-loader'; //'proto-loader' for .proto file loading.

const packageDefinition = protoLoader.loadSync(path.join(__dirname, './a.proto')); // Loads the 'a.proto' file synchronously.

const personProto = grpc.loadPackageDefinition(packageDefinition); // Interprets the loaded .proto definition.

const PERSONS = [
    {
        name: "shatadal",
        age: 21
    },
    {
        name: "raman",
        age: 22
    },
];

//@ts-ignore // call is equivalent of req and callback is equivalent of res in express servers .....
function addPerson(call, callback) { // Implements the 'addPerson' RPC method.
    console.log(call) // Logs the incoming gRPC call.
    let person = { // Creates a new person object from the request.
        name: call.request.name, // Extracts name from the request.
        age: call.request.age // Extracts age from the request.
    }
    PERSONS.push(person); // Adds the new person to the PERSONS array.
    callback(null, person) // Sends the added person back as a successful response.
}

const server = new grpc.Server(); // Creates a new gRPC server instance.

server.addService((personProto.AddressBookService as ServiceClientConstructor).service, { addPerson: addPerson }); // Adds the 'AddressBookService' and its implementation.

server.bindAsync('0.0.0.0:50051', grpc.ServerCredentials.createInsecure(), () => { // Binds the server to an address/port with insecure credentials.
    server.start(); // Starts the gRPC server to accept requests.
});