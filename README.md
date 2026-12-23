# Student Management Blockchain

A blockchain-based Student Information Management System developed using **Solidity, Hardhat, Ganache, and Ethereum**.

This project uses a smart contract to store and manage student information securely on a local Ethereum blockchain.

## Features

- **Add Student:** Add a new student record with ID, name, age, and department.
- **Update Student:** Update the information of an existing student.
- **Get Student:** Retrieve student information using the student ID.
- **Duplicate Prevention:** Prevents adding a student with an already existing ID.
- **Blockchain Storage:** Stores student records through a Solidity smart contract.

## Technologies Used

- Solidity 0.8.20
- Hardhat
- Ganache Desktop
- Node.js
- Ethers.js
- JavaScript
- Git and GitHub

## Project Structure

```text
Student-Management-Blockchain/
│
├── contracts/
│   └── StudentManagement.sol
│
├── scripts/
│   └── deploy.js
│
├── hardhat.config.js
├── package.json
├── package-lock.json
└── .gitignore
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/kumailbaltee/Student-Management-Blockchain.git
```

### 2. Open the Project Folder

```bash
cd Student-Management-Blockchain
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start Ganache

Open Ganache Desktop and start a local Ethereum blockchain.

Default RPC URL:

```text
http://127.0.0.1:7545
```

### 5. Compile the Smart Contract

```bash
npx hardhat compile
```

### 6. Deploy and Test the Smart Contract

```bash
npx hardhat run scripts/deploy.js --network ganache
```

## Smart Contract Functions

| Function | Description |
|---|---|
| `addStudent()` | Adds a new student |
| `updateStudent()` | Updates student details |
| `getStudent()` | Retrieves student details |

## Example Output

**Original Student Record**

- ID: 101
- Name: Ali
- Age: 21
- Department: Computer Science

**Updated Student Record**

- ID: 101
- Name: Ahmed
- Age: 22
- Department: Software Engineering

## Author

**Kumail Baltee**

## License

This project is developed for educational and academic purposes.