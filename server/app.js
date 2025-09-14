const express= require('express');
const mongoose= require('mongoose');
const path= require('path');
const bodyParser= require('body-parser');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');



const app= express();
app.use(bodyParser.urlencoded({ extended: false}));
app.use(bodyParser.json()); 
const port= 5000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req,res)=>{
    res.sendFile(__dirname + '/public/Twedemo.html');
})

console.log(__dirname+ '/public/Twedemo.html');

mongoose.connect('mongodb://localhost:27017/')
const db= mongoose.connection
db.once('open', ()=>{
    console.log("Mongodb connection succesfull")
})

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/weddingPlanner')
    .then(() => console.log("MongoDB connection successful"))
    .catch(err => console.error("MongoDB connection error:", err));

// User schema
const userSchema = new mongoose.Schema({
    name: String,
    email: { type: String, unique: true },
    phone: String,
    password: String,
});

const User = mongoose.model('User', userSchema);

// Create Account Route
app.post('/create-account', async (req, res) => {
    const { name, email, phone, password } = req.body;

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ name, email, phone, password: hashedPassword });
        await newUser.save();
        res.json({ success: true, message: 'Account created successfully!' });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Error creating account: ' + err.message });
    }
});

// Login Route
app.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ success: false, message: 'Invalid email or password' });
        }

        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.status(400).json({ success: false, message: 'Invalid email or password' });
        }

        // Optionally create a token (if you're using token-based authentication)
        const token = jwt.sign({ userId: user._id }, 'your_jwt_secret', { expiresIn: '1h' });

        res.json({ success: true, message: 'Login successful', token });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Error logging in: ' + err.message });
    }
});

const Schema= mongoose.Schema;

const dataschema= new Schema({
    vendor_name: String,
    vendor_email:[String],
    vendor_phone: String,
    vendor_category: String,
    vendor_description: String,
    vendor_portfolio: String,
    vendor_location: String,
    vendor_images: [String],   
    vendor_email: [String],
    password: String,
})

const Data= mongoose.model('Data', dataschema);

app.post('/submit', (req, res)=>{
    const {vendor_name, vendor_email, vendor_phone, vendor_category, vendor_description, vendor_portfolio, vendor_location, vendor_images, account_email, password}= req.body;
    const newData= new Data({
        vendor_name,
        vendor_email,
        vendor_phone,
        vendor_category,
        vendor_description,
        vendor_portfolio,
        vendor_location,
        vendor_images,
        account_email,
        password,
    });
    newData.save();

    res.send('data submitted successfully');
})

app.listen(port,()=>{
    console.log(`server is running at port ${port}`)
})