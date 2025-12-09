Express.js Survival Kit

These snippets are designed to be generic.
Use placeholders like MODEL_NAME or RESOURCE and replace them with your own values (e.g., Product, User, Order).

1. The One-Liner Setup (Terminal)
<div class="snippet-box"> <button class="copy-btn" onclick="copySnippet('cmd1')">Copy</button> <pre id="cmd1"><code> npm init -y && npm install express mongoose cors dotenv jsonwebtoken bcryptjs </code></pre> </div>

(Optional: add nodemon as a dev dependency)

2. Server Skeleton (server.js)
<div class="snippet-box"> <button class="copy-btn" onclick="copySnippet('srv1')">Copy</button> <pre id="srv1"><code> const express = require('express'); const cors = require('cors'); const dotenv = require('dotenv'); const connectDB = require('./config/db');

// Load env vars
dotenv.config();

// Connect to Database
connectDB();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes
// app.use('/api/users', require('./routes/userRoutes'));
// app.use('/api/products', require('./routes/productRoutes'));

app.get('/', (req, res) => {
res.send('API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
console.log(`Server running on port ${PORT}`);
});
</code></pre>

</div>
3. Database Connector (config/db.js)
<div class="snippet-box"> <button class="copy-btn" onclick="copySnippet('db1')">Copy</button> <pre id="db1"><code> const mongoose = require('mongoose');

const connectDB = async () => {
try {
const conn = await mongoose.connect(process.env.MONGO_URI);
console.log(`MongoDB Connected: ${conn.connection.host}`);
} catch (error) {
console.error(`Error: ${error.message}`);
process.exit(1);
}
};

module.exports = connectDB;
</code></pre>

</div>
4. Universal Model (models/ModelName.js)
<div class="snippet-box"> <button class="copy-btn" onclick="copySnippet('model1')">Copy</button> <pre id="model1"><code> const mongoose = require('mongoose');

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
role: {
type: String,
default: 'user',
},
}, {
timestamps: true
});

module.exports = mongoose.model('MODEL_NAME', MODEL_NAMESchema);
</code></pre>

</div>
5. CRUD Controller (controllers/controllerName.js)
<div class="snippet-box"> <button class="copy-btn" onclick="copySnippet('crud1')">Copy</button> <pre id="crud1"><code> const MODEL_NAME = require('../models/MODEL_NAME');

exports.getAll = async (req, res) => {
try {
const items = await MODEL_NAME.find();
res.status(200).json(items);
} catch (error) {
res.status(500).json({ message: error.message });
}
};

exports.getOne = async (req, res) => {
try {
const item = await MODEL_NAME.findById(req.params.id);
if (!item) return res.status(404).json({ message: 'Item not found' });
res.status(200).json(item);
} catch (error) {
res.status(500).json({ message: error.message });
}
};

exports.create = async (req, res) => {
try {
const newItem = await MODEL_NAME.create(req.body);
res.status(201).json(newItem);
} catch (error) {
res.status(400).json({ message: error.message });
}
};

exports.update = async (req, res) => {
try {
const updatedItem = await MODEL_NAME.findByIdAndUpdate(
req.params.id,
req.body,
{ new: true }
);
res.status(200).json(updatedItem);
} catch (error) {
res.status(400).json({ message: error.message });
}
};

exports.delete = async (req, res) => {
try {
await MODEL_NAME.findByIdAndDelete(req.params.id);
res.status(200).json({ message: 'Item deleted' });
} catch (error) {
res.status(500).json({ message: error.message });
}
};
</code></pre>

</div>
6. Router (routes/routes.js)
<div class="snippet-box"> <button class="copy-btn" onclick="copySnippet('router1')">Copy</button> <pre id="router1"><code> const express = require('express'); const router = express.Router(); const { getAll, getOne, create, update, delete: remove } = require('../controllers/CONTROLLER_NAME');

router.route('/').get(getAll).post(create);
router.route('/:id').get(getOne).put(update).delete(remove);

module.exports = router;
</code></pre>

</div>
7. Auth Middleware (middleware/authMiddleware.js)
<div class="snippet-box"> <button class="copy-btn" onclick="copySnippet('auth1')">Copy</button> <pre id="auth1"><code> const jwt = require('jsonwebtoken'); const User = require('../models/User');

const protect = async (req, res, next) => {
let token;

if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
        token = req.headers.authorization.split(' ')[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = await User.findById(decoded.id).select('-password');
        return next();
    } catch (error) {
        return res.status(401).json({ message: 'Not authorized' });
    }
}

res.status(401).json({ message: 'Not authorized, no token' });


};

module.exports = { protect };
</code></pre>

</div>
8. Bug Fix Checklist

"Cannot GET /api/…" → Did you add the route in server.js?

"req.body undefined" → Did you add express.json()?

CORS Error → Did you install and use cors?

Database Fail → Is your .env correct?

App crashes → Missing brackets / parentheses.

9. User Auth Controller
<div class="snippet-box"> <button class="copy-btn" onclick="copySnippet('authctrl1')">Copy</button> <pre id="authctrl1"><code> const jwt = require('jsonwebtoken'); const bcrypt = require('bcryptjs'); const User = require('../models/User');

exports.registerUser = async (req, res) => { ... }
exports.loginUser = async (req, res) => { ... }
exports.getMe = async (req, res) => { res.status(200).json(req.user); }

const generateToken = (id) => {
return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};
</code></pre>

</div>
10. File Upload Middleware (multer)
<div class="snippet-box"> <button class="copy-btn" onclick="copySnippet('multer1')">Copy</button> <pre id="multer1"><code> const multer = require('multer'); const path = require('path');

const storage = multer.diskStorage({
destination: './uploads/',
filename: (req, file, cb) => {
cb(null, file.fieldname + '-' + Date.now() +
path.extname(file.originalname));
}
});

function checkFileType(file, cb) {
const filetypes = /jpeg|jpg|png|gif/;
const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
const mimetype = filetypes.test(file.mimetype);

if (mimetype && extname) cb(null, true);
else cb('Error: Images Only!');


}

const upload = multer({
storage,
limits: { fileSize: 1000000 },
fileFilter: (req, file, cb) => checkFileType(file, cb)
});

module.exports = upload;
</code></pre>

</div>
11. Data Seeder (seeder.js)
<div class="snippet-box"> <button class="copy-btn" onclick="copySnippet('seed1')">Copy</button> <pre id="seed1"><code> const mongoose = require('mongoose'); const dotenv = require('dotenv'); const connectDB = require('./config/db'); const User = require('./models/User');

dotenv.config();
connectDB();

const importData = async () => {
try {
await User.deleteMany();

    const users = [
        { name: 'Admin User', email: 'admin@example.com', password: '123' },
        { name: 'John Doe', email: 'john@example.com', password: '123' }
    ];

    await User.insertMany(users);

    console.log('Data Imported!');
    process.exit();
} catch (error) {
    console.error(error);
    process.exit(1);
}


};

importData();
</code></pre>

</div>
12. .env Template
<div class="snippet-box"> <button class="copy-btn" onclick="copySnippet('env1')">Copy</button> <pre id="env1"><code> NODE_ENV=development PORT=5000 MONGO_URI=mongodb://localhost:27017/my_app_db JWT_SECRET=mysecretkey123 </code></pre> </div>
13. Frontend Bonus: API Service (React)
<div class="snippet-box"> <button class="copy-btn" onclick="copySnippet('api1')">Copy</button> <pre id="api1"><code> import axios from 'axios';

const API_URL = 'http://localhost:5000/api/
';

const register = async (userData) => {
const response = await axios.post(API_URL + 'users', userData);
if (response.data) localStorage.setItem('user', JSON.stringify(response.data));
return response.data;
};

const login = async (userData) => {
const response = await axios.post(API_URL + 'users/login', userData);
if (response.data) localStorage.setItem('user', JSON.stringify(response.data));
return response.data;
};

const getProtectedData = async (token) => {
const config = { headers: { Authorization: `Bearer ${token}` } };
const response = await axios.get(API_URL + 'products', config);
return response.data;
};

export default { register, login, getProtectedData };
</code></pre>

</div>


<style>
.snippet-box {
  position: relative;
  background: #fff;
  border: 1px solid #ddd;
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 20px;
}
pre {
  background: #1e1e1e;
  color: #dcdcdc;
  padding: 12px;
  border-radius: 6px;
  overflow-x: auto;
}
.copy-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  padding: 6px 10px;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>

<script>
function copySnippet(id) {
  const text = document.getElementById(id).innerText;
  navigator.clipboard.writeText(text).then(() => alert('Copied!'));
}
</script>
