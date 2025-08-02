# gRPC Person Service

A simple gRPC service for managing a person address book, demonstrating basic gRPC concepts in TypeScript.

## Features
- Add new persons to an in-memory address book
- Built with Node.js and TypeScript
- Uses Protocol Buffers for service definition

## Prerequisites
- Node.js (v14 or later)
- npm/yarn

## Setup
1. Clone the repository
2. Install dependencies:
```bash
npm install
```
3. Compile TypeScript:
```bash
npm run build
```
4. Start the server:
```bash
npm start
```

## Project Structure
```
WEEK24.1_GRPC/
├── src/
│   └── index.ts       # Main server implementation
├── a.proto            # Protocol Buffer definition
├── dist/              # Compiled output
├── node_modules/      # Dependencies
├── package.json       # Project configuration
├── package-lock.json  # Dependency lockfile
└── tsconfig.json      # TypeScript configuration
```

## Service Definition
The service is defined in `a.proto` and implements:
- `addPerson`: Adds a new person to the address book

## Testing

### Running the Server
```bash
tsc -b
node dist/index.js
```

### Testing with Postman
1. Open Postman and select `File ⇒ New ⇒ GRPC`
2. Import the `a.proto` file
3. Set the server URL to `grpc://localhost:50051`
4. Select the `addPerson` method
5. Send a test request with:
```json
{
  "name": "shatadal",
  "age": 22
}
```
6. You should receive the added person object in response

### Example Usage
You can test the service using a gRPC client like [BloomRPC](https://github.com/uw-labs/bloomrpc) or `grpcurl`:

```bash
grpcurl -plaintext -d '{"name":"test", "age":30}' localhost:50051 AddressBookService/addPerson
```

## Implementation Notes
- The server runs on port 50051
- Uses insecure credentials (for development only)
- Maintains an in-memory array of persons
- Logs incoming requests to console
