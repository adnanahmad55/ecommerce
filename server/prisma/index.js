const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');
require('dotenv').config();

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

// --- ROUTES ---

// 1. REGISTER (Sign Up)
app.post('/api/register', async (req, res) => {
  const { name, email, password, role } = req.body; 
  // role 'user' hoga ya 'seller'

  try {
    // Check agar user pehle se hai
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ error: "Email already exists" });
    }

    // Naya user banao
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password, // Note: Production mein password encrypt karna chahiye
        role: role || 'user' // Agar kuch nahi bheja to 'user' banega
      }
    });

    res.json({ message: "Registration successful!", user });
  } catch (error) {
    res.status(500).json({ error: "Registration failed", details: error.message });
  }
});

// 2. LOGIN (Sign In)
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await prisma.user.findUnique({ where: { email } });

    // Agar user nahi mila ya password galat hai
    if (!user || user.password !== password) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    // Success! Role bhi bhejenge taaki frontend ko pata chale kahan bhejna hai
    res.json({ 
      message: "Login successful", 
      user: { id: user.id, name: user.name, email: user.email, role: user.role } 
    });

  } catch (error) {
    res.status(500).json({ error: "Login failed" });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});