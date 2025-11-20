require('dotenv').config();
require("./models/User");   // <-- IMPORTANT

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');
const userRoutes = require("./routes/userRoutes");

const app = express();
app.use(cors());
app.use(express.json());

connectDB(process.env.MONGO_URI);

app.use('/api/tasks', taskRoutes);
app.use("/api/users", userRoutes);

// optional user routes (for assign-to)
app.get('/', (req, res) => res.send('Task API running'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
