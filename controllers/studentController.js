const Student = require("../models/Student");



exports.addStudent = async (req, res) => {
  try {
    const { name, rollNumber, className, section, marks } = req.body;

    const newStudent = new Student({
      name,
      rollNumber,
      className,
      section,
      marks
    });

    await newStudent.save();

    res.status(201).json(newStudent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateStudent = async (req, res) => {
  try {
    const rollNumber = req.params.roll;

    const { name, className, section, marks } = req.body;

    const updatedStudent = await Student.findOneAndUpdate(
      { rollNumber: rollNumber },
      { name, className, section, marks },
      { new: true }
    );

    if (!updatedStudent) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json(updatedStudent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};




exports.getStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.getStudent = async (req, res) => {
  try {
    const student = await Student.findOne({ rollNumber: req.params.roll });

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteStudent = async (req, res) => {
  try {
    await Student.findOneAndDelete({ rollNumber: req.params.roll });

    res.json({ message: "Student deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};