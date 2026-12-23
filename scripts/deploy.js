
const hre = require("hardhat");

async function main() {

    // Get contract
    const Student = await hre.ethers.getContractFactory(
        "StudentManagement"
    );

    // Deploy contract
    const student = await Student.deploy();

    await student.waitForDeployment();

    console.log("Contract deployed successfully!");

    console.log(
        "Contract Address:",
        await student.getAddress()
    );

    // Add student
    let tx = await student.addStudent(
        101,
        "Ali",
        21,
        "Computer Science"
    );

    await tx.wait();

    console.log("Student added successfully!");

    // Retrieve student
    let data = await student.getStudent(101);

    console.log("Student Record:");
    console.log("ID:", data[0].toString());
    console.log("Name:", data[1]);
    console.log("Age:", data[2].toString());
    console.log("Department:", data[3]);

    // Update student
    tx = await student.updateStudent(
        101,
        "Ahmed",
        22,
        "Software Engineering"
    );

    await tx.wait();

    console.log("Student updated successfully!");

    // Retrieve updated student
    data = await student.getStudent(101);

    console.log("Updated Student Record:");
    console.log("ID:", data[0].toString());
    console.log("Name:", data[1]);
    console.log("Age:", data[2].toString());
    console.log("Department:", data[3]);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
