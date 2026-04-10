/**
 * Database Seed Script
 * 
 * Run this script to add sample data to your SQLite database:
 *   npx ts-node scripts/seed-database.ts
 * 
 * Or with tsx:
 *   npx tsx scripts/seed-database.ts
 */

import Database from 'better-sqlite3'
import path from 'path'

const dbPath = path.join(process.cwd(), 'healthcare.db')
const db = new Database(dbPath)

console.log('Seeding database...')

// Sample patients
const samplePatients = [
  {
    id: 'patient-001',
    email: 'john.doe@email.com',
    name: 'John Doe',
    password: 'password123',
    role: 'patient',
    isVerified: 1,
    createdAt: '2024-01-15T00:00:00.000Z',
  },
  {
    id: 'patient-002',
    email: 'jane.smith@email.com',
    name: 'Jane Smith',
    password: 'password123',
    role: 'patient',
    isVerified: 1,
    createdAt: '2024-02-20T00:00:00.000Z',
  },
  {
    id: 'patient-003',
    email: 'mike.johnson@email.com',
    name: 'Mike Johnson',
    password: 'password123',
    role: 'patient',
    isVerified: 0,
    createdAt: '2024-03-10T00:00:00.000Z',
  },
]

// Sample certificates
const sampleCertificates = [
  {
    id: 'cert-001',
    patientId: 'patient-001',
    patientName: 'John Doe',
    patientEmail: 'john.doe@email.com',
    certificateType: 'COVID-19 Vaccination',
    issuedBy: 'City General Hospital',
    issueDate: '2024-01-20T00:00:00.000Z',
    expiryDate: null,
    description: 'Full vaccination course completed - Pfizer-BioNTech. Two doses administered as per WHO guidelines.',
    blockchainHash: '0x7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069',
    transactionId: '0xabc123def456789abc123def456789abc123def456789',
    status: 'verified',
    createdAt: '2024-01-20T00:00:00.000Z',
  },
  {
    id: 'cert-002',
    patientId: 'patient-001',
    patientName: 'John Doe',
    patientEmail: 'john.doe@email.com',
    certificateType: 'Medical Fitness Certificate',
    issuedBy: 'HealthCare Plus Clinic',
    issueDate: '2024-02-15T00:00:00.000Z',
    expiryDate: '2025-02-15T00:00:00.000Z',
    description: 'Annual medical fitness examination - All parameters normal. Fit for employment and travel purposes.',
    blockchainHash: '0x2c26b46b68ffc68ff99b453c1d30413413422d706483bfa0f98a5e886266e7ae',
    transactionId: '0xdef789ghi012345def789ghi012345def789ghi012345',
    status: 'verified',
    createdAt: '2024-02-15T00:00:00.000Z',
  },
  {
    id: 'cert-003',
    patientId: 'patient-002',
    patientName: 'Jane Smith',
    patientEmail: 'jane.smith@email.com',
    certificateType: 'Blood Donation Certificate',
    issuedBy: 'Red Cross Blood Bank',
    issueDate: '2024-03-01T00:00:00.000Z',
    expiryDate: null,
    description: 'Voluntary blood donation - Type O+. 450ml whole blood collected successfully.',
    blockchainHash: '0x3fdba35f04dc8c462986c992bcf875546257113072a909c162f7e470e581e278',
    transactionId: '0xghi345jkl678901ghi345jkl678901ghi345jkl678901',
    status: 'verified',
    createdAt: '2024-03-01T00:00:00.000Z',
  },
  {
    id: 'cert-004',
    patientId: 'patient-001',
    patientName: 'John Doe',
    patientEmail: 'john.doe@email.com',
    certificateType: 'Hepatitis B Vaccination',
    issuedBy: 'Metro Health Center',
    issueDate: '2024-04-10T00:00:00.000Z',
    expiryDate: null,
    description: 'Hepatitis B vaccination series completed. Three-dose regimen administered over 6 months.',
    blockchainHash: '0x4a5c6d7e8f90a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6',
    transactionId: '0xjkl901mno234567jkl901mno234567jkl901mno234567',
    status: 'verified',
    createdAt: '2024-04-10T00:00:00.000Z',
  },
  {
    id: 'cert-005',
    patientId: 'patient-002',
    patientName: 'Jane Smith',
    patientEmail: 'jane.smith@email.com',
    certificateType: 'Allergy Test Report',
    issuedBy: 'Allergy & Immunology Specialists',
    issueDate: '2024-05-22T00:00:00.000Z',
    expiryDate: '2026-05-22T00:00:00.000Z',
    description: 'Comprehensive allergy panel test completed. Identified allergies: Peanuts, Dust Mites. No drug allergies detected.',
    blockchainHash: '0x5b6c7d8e9f01a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7',
    transactionId: '0xmno567pqr890123mno567pqr890123mno567pqr890123',
    status: 'verified',
    createdAt: '2024-05-22T00:00:00.000Z',
  },
  {
    id: 'cert-006',
    patientId: 'patient-003',
    patientName: 'Mike Johnson',
    patientEmail: 'mike.johnson@email.com',
    certificateType: 'Eye Examination Certificate',
    issuedBy: 'Vision Care Eye Hospital',
    issueDate: '2024-06-15T00:00:00.000Z',
    expiryDate: '2025-06-15T00:00:00.000Z',
    description: 'Complete eye examination performed. Visual acuity: 20/20 both eyes. No signs of glaucoma or cataracts.',
    blockchainHash: '0x6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7',
    transactionId: '0xpqr123stu456789pqr123stu456789pqr123stu456789',
    status: 'verified',
    createdAt: '2024-06-15T00:00:00.000Z',
  },
]

// Insert patients (ignore if already exists)
const insertPatient = db.prepare(`
  INSERT OR IGNORE INTO users (id, email, name, password, role, is_verified, created_at)
  VALUES (?, ?, ?, ?, ?, ?, ?)
`)

for (const patient of samplePatients) {
  insertPatient.run(
    patient.id,
    patient.email,
    patient.name,
    patient.password,
    patient.role,
    patient.isVerified,
    patient.createdAt
  )
  console.log(`Added patient: ${patient.name}`)
}

// Insert certificates (ignore if already exists)
const insertCertificate = db.prepare(`
  INSERT OR IGNORE INTO certificates (
    id, patient_id, patient_name, patient_email, certificate_type,
    issued_by, issue_date, expiry_date, description, file_url,
    blockchain_hash, transaction_id, status, created_at
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`)

for (const cert of sampleCertificates) {
  insertCertificate.run(
    cert.id,
    cert.patientId,
    cert.patientName,
    cert.patientEmail,
    cert.certificateType,
    cert.issuedBy,
    cert.issueDate,
    cert.expiryDate,
    cert.description,
    null, // fileUrl
    cert.blockchainHash,
    cert.transactionId,
    cert.status,
    cert.createdAt
  )
  console.log(`Added certificate: ${cert.certificateType} for ${cert.patientName}`)
}

db.close()
console.log('\nDatabase seeded successfully!')
console.log('Database file: healthcare.db')
