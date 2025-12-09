Here is your complete **Express.js Survival Kit**.

These snippets are designed to be **generic**. I have used uppercase placeholders like `MODEL_NAME` or `RESOURCE` where you need to type your specific data (e.g., `Product`, `User`, `Order`).

### 1. The "One-Liner" Setup (Terminal)

Don't waste time typing install commands one by one. Copy this string and keep it in a notepad. It installs everything you typically need for a MERN backend.

Bash

```
npm init -y && npm install express mongoose cors dotenv jsonwebtoken bcryptjs
```

_(Optional: add `nodemon` as a dev dependency if you want)_

---

### 2. The Server Skeleton (`server.js`)

This sets up the app, middleware, and connections. It includes a "Health Check" route so you can instantly see if your server is running.

JavaScript

```js
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load env vars
dotenv.config();

// Connect to Database
connectDB();

const app = express();

// Middleware
app.use(express.json()); // Parses JSON body
app.use(cors()); // Fixes CORS errors

// Routes
// app.use('/api/users', require('./routes/userRoutes'));
// app.use('/api/products', require('./routes/productRoutes'));

// Health Check (For testing)
app.get('/', (req, res) => {
    res.send('API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
```

---

### 3. The Database Connector (`config/db.js`)

This includes a `try-catch` block so if your Mongo URI is wrong, it tells you exactly why the app crashed (helps with your debugging fears).

JavaScript

```js
const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1); // Stop app if DB fails
    }
};

module.exports = connectDB;
```

---

### 4. The "Universal" Model (`models/ModelName.js`)

A standard schema. Just change the field names. I included timestamps automatically because they are often required in competitions.

JavaScript

```js
const mongoose = require('mongoose');

const MODEL_NAMESchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a name'],
    },
    email: {
        type: String,
        required: [true, 'Please add an email'],
        unique: true,
    },
    // Add extra fields here
    role: {
        type: String,
        default: 'user',
    },
}, {
    timestamps: true // Automatically adds createdAt and updatedAt
});

module.exports = mongoose.model('MODEL_NAME', MODEL_NAMESchema);
```

---

### 5. The "CRUD" Controller (`controllers/controllerName.js`)

**This is your most valuable snippet.** It covers Getting all, Getting one, Creating, Updating, and Deleting.

- **Strategy:** I used `async/await` with `try-catch` blocks everywhere. This ensures that if you make a mistake, the console logs the error instead of the server freezing silently.
    

JavaScript

```js
const MODEL_NAME = require('../models/MODEL_NAME');

// @desc    Get all items
// @route   GET /api/resource
exports.getAll = async (req, res) => {
    try {
        const items = await MODEL_NAME.find();
        res.status(200).json(items);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single item
// @route   GET /api/resource/:id
exports.getOne = async (req, res) => {
    try {
        const item = await MODEL_NAME.findById(req.params.id);
        if (!item) return res.status(404).json({ message: 'Item not found' });
        res.status(200).json(item);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create new item
// @route   POST /api/resource
exports.create = async (req, res) => {
    try {
        const newItem = await MODEL_NAME.create(req.body);
        res.status(201).json(newItem);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update item
// @route   PUT /api/resource/:id
exports.update = async (req, res) => {
    try {
        const updatedItem = await MODEL_NAME.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true } // Return the updated object
        );
        res.status(200).json(updatedItem);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete item
// @route   DELETE /api/resource/:id
exports.delete = async (req, res) => {
    try {
        await MODEL_NAME.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: 'Item deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
```

---

### 6. The Router (`routes/routes.js`)

Connects the URLs to the controller functions above.

JavaScript

```js
const express = require('express');
const router = express.Router();
const { getAll, getOne, create, update, delete: remove } = require('../controllers/CONTROLLER_NAME');

router.route('/').get(getAll).post(create);
router.route('/:id').get(getOne).put(update).delete(remove);

module.exports = router;
```

---

### 7. The Auth Middleware (JWT Protection) (`middleware/authMiddleware.js`)

If the competition requires "Login/Signup", you will need this to protect routes.

JavaScript

```js
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // Get token from header
            token = req.headers.authorization.split(' ')[1];

            // Verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Get user from the token
            req.user = await User.findById(decoded.id).select('-password');

            next();
        } catch (error) {
            console.log(error);
            res.status(401).json({ message: 'Not authorized' });
        }
    }

    if (!token) {
        res.status(401).json({ message: 'Not authorized, no token' });
    }
};

module.exports = { protect };
```

---

### 8. The Cheat Sheet: Common Bugs Fixer

Since you worry about errors, keep this checklist next to you:

1. **"Cannot GET /api/..."** → Did you add `app.use('/api/...', require('./routes...'))` in `server.js`?
    
2. **"req.body is undefined"** → Did you add `app.use(express.json())` in `server.js`?
    
3. **CORS Error in Browser** → Did you install and use `cors`?
    
4. **Database Connection Fail** → Check your `.env` file. Is the `MONGO_URI` correct? (It usually looks like `mongodb://localhost:27017/my_db_name` for local).
    
5. **App crashes on save** → Check for missing curly braces `}` or parentheses `)`. (Use "Format on Save"!)123
    

### How to use these efficiently456

1. **Practice once now:** Create a dummy folder. Run the "One-Liner" install command.789
    
2. **Copy Paste:** Create the files in the structure I listed in the previous response (`config`, `controllers`, `models`, `routes`). Copy the code above into them.
    
3. **Ru13n:** Type `node server.js` and see if it works.
    


Since you are prone to syntax errors and are a "slow writer," the **Data Seeder** snippet below is a lifesaver. It allows you to fill your database with dummy data instantly without manually typing JSON into Postman/MongoDB Compass.

### 9. The User Auth Controller (`controllers/userController.js`)

This handles the logic for registering, logging in, and generating the JWT token.

- **Prerequisites:** You need `bcryptjs` and `jsonwebtoken` installed.
    

JavaScript

```js
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

// @desc    Register new user
// @route   POST /api/users
exports.registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Please add all fields' });
        }

        // Check if user exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create user
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
        });

        if (user) {
            res.status(201).json({
                _id: user.id,
                name: user.name,
                email: user.email,
                token: generateToken(user._id),
            });
        } else {
            res.status(400).json({ message: 'Invalid user data' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Authenticate a user
// @route   POST /api/users/login
exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check for user email
        const user = await User.findOne({ email });

        if (user && (await bcrypt.compare(password, user.password))) {
            res.json({
                _id: user.id,
                name: user.name,
                email: user.email,
                token: generateToken(user._id),
            });
        } else {
            res.status(400).json({ message: 'Invalid credentials' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get user data
// @route   GET /api/users/me
exports.getMe = async (req, res) => {
    // req.user was set in the middleware
    res.status(200).json(req.user);
};

// Generate JWT
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};
```

---

### 10. The File Upload Middleware (`middleware/uploadMiddleware.js`)123

Competitions almost _always_ ask for image uploads (e.g., "User Profile Picture" or "Product Image"). Doi4ng this from memory is hard.56

- **Install:** `npm install multer`
    
- **Note:** Create a folder 7named `uploads` in your root directory manually.8
    

JavaScript

```js
const multer = require('multer');
const path = require('path');

// Set storage engine
const storage = multer.diskStorage({
    destination: './uploads/',
    filename: function (req, file, cb) {
        // Creates unique filename: fieldname-timestamp.jpg
        cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname));
    }
});

// Check file type
function checkFileType(file, cb) {
    const filetypes = /jpeg|jpg|png|gif/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);

    if (mimetype && extname) {
        return cb(null, true);
    } else {
        cb('Error: Images Only!');
    }
}

// Init upload
const upload = multer({
    storage: storage,
    limits: { fileSize: 1000000 }, // 1MB Limit
    fileFilter: function (req, file, cb) {
        checkFileType(file, cb);
    }
});

module.exports = upload;
```

**How to use it in routes:**

JavaScript

```js
// In your route file
const upload = require('../middleware/uploadMiddleware');
router.post('/', upload.single('image'), createController);
// Access file in controller via: req.file.path
```

---

### 11. The Data Seeder (`seeder.js`)

This is for YOU specifically.

Since you are slow at typing, you cannot afford to manually create 20 products in the app to show the judges. Create this script in the root folder.

- Run it via terminal: `node seeder.js` (Destroys old data, imports new data).
    

JavaScript

```js
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const User = require('./models/User'); 
// Import other models...

dotenv.config();
connectDB();

const importData = async () => {
    try {
        // 1. Clear existing data
        await User.deleteMany();
        
        // 2. Create Dummy Data
        const users = [
            { name: 'Admin User', email: 'admin@example.com', password: '123' },
            { name: 'John Doe', email: 'john@example.com', password: '123' },
        ];

        // 3. Insert Data
        await User.insertMany(users);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

importData();
```

---

### 12. The `.env` Template9

You must not make typos here. Copy-paste this in10to your `.env` file immediately.

Code snippet

```sql
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/my_app_db
JWT_SECRET=mysecretkey123
```

---

### 13. Frontend Bonus: The API Service (`frontend/src/features/apiService.js`)

If you are using React (MERN), you will likely struggle with `fetch` syntax or headers. Create one helper file in your frontend to handle all backend calls.

- **Install:** `npm install axios` (in frontend folder)
    

JavaScript

```js
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/';

// Register user
const register = async (userData) => {
  const response = await axios.post(API_URL + 'users', userData);
  if (response.data) {
    localStorage.setItem('user', JSON.stringify(response.data));
  }
  return response.data;
};

// Login user
const login = async (userData) => {
  const response = await axios.post(API_URL + 'users/login', userData);
  if (response.data) {
    localStorage.setItem('user', JSON.stringify(response.data));
  }
  return response.data;
};

// Get Data with Token
const getProtectedData = async (token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await axios.get(API_URL + 'products', config);
  return response.data;
};

const authService = {
  register,
  login,
  getProtectedData
};

export default authService;
```

### Final Advice for the Competition

1. **Don't start with code.** Spend the first 10 minutes drawing on paper. What are the Models? What are the Routes? If you code without a plan, you will get lost.
    
2. **Snippet Hierarchy:**
    
    - Setup `server.js` & `db.js` first.
        
    - Create `Models` next.
        
    - Create `Controllers` (Paste the CRUD snippet).
        
    - Create `Routes`.
        
    - Test with Postman/Thunder Client.
        
3. **Panic Button:** If you get a syntax error you can't solve in 5 minutes, **comment out the code** and return a dummy response (`res.json({msg: "fake data"})`). A working app with fake data is better than a broken app.
    
