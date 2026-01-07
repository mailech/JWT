const mongoose = require('mongoose');

// mongoose.connect('mongodb+srv://subhash:Subhash11@cluster0.f9y4hik.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0')
// Use an explicit DB name (avoid implicit `test` database)
const DB_NAME = process.env.MONGO_DB || 'myapp';
const MONGO_URI = `mongodb://localhost:27017/${DB_NAME}`;

// Recent MongoDB driver versions no longer require these options — omit them.
mongoose.connect(MONGO_URI)
	.then(() => console.log(`Connected to MongoDB (${MONGO_URI})`))
	.catch(err => console.log('MongoDB connection error:', err));

exports.mongoose = mongoose;