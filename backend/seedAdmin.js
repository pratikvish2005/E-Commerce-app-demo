const mongoose = require('mongoose')
const dotenv = require('dotenv')
const User = require('./models/User')
const bcrypt = require('bcryptjs')
dotenv.config()

async function run(){
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/ecommerce')
  const existing = await User.findOne({ email: 'admin@example.com' })
  if (existing) { console.log('Admin exists'); process.exit(0) }
  const hashed = await bcrypt.hash('password', 10)
  await User.create({ name: 'Admin', email: 'admin@example.com', password: hashed, role: 'admin' })
  console.log('Admin created: admin@example.com / password')
  process.exit(0)
}

run().catch(e=>{ console.error(e); process.exit(1) })
