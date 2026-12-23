
 // SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract StudentManagement {

    // Student structure
    struct Student {
        uint id;
        string name;
        uint age;
        string department;
    }

    // Store student records
    mapping(uint => Student) public students;

    // Check student existence
    mapping(uint => bool) public studentExists;

    // Add new student
    function addStudent(
        uint _id,
        string memory _name,
        uint _age,
        string memory _department
    ) public {

        require(!studentExists[_id],
            "Student already exists");

        students[_id] = Student(
            _id,
            _name,
            _age,
            _department
        );

        studentExists[_id] = true;
    }

    // Update existing student
    function updateStudent(
        uint _id,
        string memory _name,
        uint _age,
        string memory _department
    ) public {

        require(studentExists[_id],
            "Student does not exist");

        students[_id] = Student(
            _id,
            _name,
            _age,
            _department
        );
    }

    // Retrieve student information
    function getStudent(uint _id)
        public
        view
        returns (
            uint,
            string memory,
            uint,
            string memory
        )
    {
        require(studentExists[_id],
            "Student does not exist");

        Student memory s = students[_id];

        return (
            s.id,
            s.name,
            s.age,
            s.department
        );
    }
}
