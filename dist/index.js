"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const path_1 = __importDefault(require("path")); // For file path operations.
const grpc = __importStar(require("@grpc/grpc-js"));
const protoLoader = __importStar(require("@grpc/proto-loader")); //'proto-loader' for .proto file loading.
const packageDefinition = protoLoader.loadSync(path_1.default.join(__dirname, '../a.proto')); // Loads the 'a.proto' file synchronously.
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
function addPerson(call, callback) {
    console.log(call); // Logs the incoming gRPC call.
    let person = {
        name: call.request.name, // Extracts name from the request.
        age: call.request.age // Extracts age from the request.
    };
    PERSONS.push(person); // Adds the new person to the PERSONS array.
    callback(null, person); // Sends the added person back as a successful response.
}
const server = new grpc.Server(); // Creates a new gRPC server instance.
server.addService(personProto.AddressBookService.service, { addPerson: addPerson }); // Adds the 'AddressBookService' and its implementation.
server.bindAsync('0.0.0.0:50051', grpc.ServerCredentials.createInsecure(), () => {
    server.start(); // Starts the gRPC server to accept requests.
});
