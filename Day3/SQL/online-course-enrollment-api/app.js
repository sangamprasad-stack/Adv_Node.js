require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const swaggerDocs = require('./swagger');
const studentRoutes = require("./routes/student.routes");
const courseRoutes = require("./routes/course.routes");
const enrollmentRoutes = require("./routes/enrollment.routes");
const authRoutes = require('./routes/auth.routes');

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(logger);

// Swagger
swaggerDocs(app);

app.use('/auth', authRoutes);
app.use("/students", studentRoutes);
app.use("/courses", courseRoutes);
app.use("/enrollments", enrollmentRoutes);

app.get('/', (req, res) => res.send('Online Course Enrollment API'));

// Error handler last
app.use(errorHandler);

module.exports = app;
