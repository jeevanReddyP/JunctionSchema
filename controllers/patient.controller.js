const Patient = require('../models/patient.model');
const Consultation = require('../models/consultation.model');

exports.createPatient = async (req, res) => {
  try {
    const patient = new Patient(req.body);
    await patient.save();
    res.status(201).json(patient);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getPatientDoctors = async (req, res) => {
  try {
    const consultations = await Consultation.find({ patientId: req.params.id, isActive: true })
      .populate({ path: 'doctorId', select: 'name specialization' });

    const doctors = consultations.map(c => c.doctorId);
    res.json(doctors);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getActiveMalePatients = async (req, res) => {
  try {
    const patients = await Patient.find({ gender: 'Male', isActive: true });
    res.json(patients);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.softDeletePatient = async (req, res) => {
  try {
    await Patient.findByIdAndUpdate(req.params.id, { isActive: false });
    await Consultation.updateMany({ patientId: req.params.id }, { isActive: false });
    res.json({ message: 'Patient and related consultations marked inactive' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
