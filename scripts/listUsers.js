const { mongoose } = require('../src/config/db');
const { User } = require('../src/models/user');

async function run() {
  try {
    await mongoose.connection;
    const docs = await User.find().limit(50).lean();
    console.log('Found', docs.length, 'users');
    console.dir(docs, { depth: null });
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

run();
