const express = require('express');
const mongoose = require('mongoose'); // Added Mongoose
const app = express();
const PORT = 3000;

// 1. DATABASE CONNECTION 
// Replace the string below with the one you copied from your screenshot!
const dbURI = 'mongodb+srv://misbahwesal_db_user:wl4dlDAhA39QEfUZ@cluster0.elhd6mv.mongodb.net/BiodiversityNGO?appName=Cluster0';

mongoose.connect(dbURI)
    .then(() => console.log('Connected to MongoDB Database! ✅'))
    .catch((err) => console.log('Database Connection Error: ❌', err));

// 2. DEFINE THE BLUEPRINT (SCHEMA)
const volunteerSchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: String,
    interests: [String],
    availability: String,
    message: String
});

const Volunteer = mongoose.model('Volunteer', volunteerSchema);

// 3. MIDDLEWARE
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// 4. ROUTES
app.post('/register', async (req, res) => {
    try {
        // This takes the data from your HTML form and saves it to MongoDB
        const newVolunteer = new Volunteer(req.body);
        await newVolunteer.save();
        
        console.log("--- New Volunteer Saved to Database ---");
        console.log("Name:", req.body.name);
        
        res.send(`<h1>Success!</h1><p>Thank you ${req.body.name}, your info is permanently saved.</p><a href="/">Go back home</a>`);
    } catch (err) {
        console.log(err);
        res.status(500).send("There was an error saving your data.");
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});