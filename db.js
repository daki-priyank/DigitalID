const mongoose = require('mongoose');

// ── Student Schema ──────────────────────────────────────
const studentSchema = new mongoose.Schema({
  name: String,
  email: String,
  studentId: String,
  department: String,
  createdAt: { type: Date, default: Date.now }
});

const Student = mongoose.model('Student', studentSchema);

// ── Your MongoDB Connection String ───────────────────────
async function connectDB() {
  try {
    await mongoose.connect('mongodb+srv://yt:vR9WuzhgUb0AmTMh@backend.lhwbobf.mongodb.net/DigitalID')
    console.log('Connected to MongoDB');

    // Insert sample student data if collection is empty
    const count = await Student.countDocuments();
    if (count === 0) {
      const sampleStudents = [
        { name: 'John Doe', email: 'john.doe@university.edu', studentId: 'STU001', department: 'Computer Science' },
        { name: 'Jane Smith', email: 'jane.smith@university.edu', studentId: 'STU002', department: 'Engineering' },
        { name: 'Bob Johnson', email: 'bob.johnson@university.edu', studentId: 'STU003', department: 'Mathematics' }
      ];
      await Student.insertMany(sampleStudents);
      console.log('Sample student data inserted');
    }
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);

  }
}

module.exports = connectDB;