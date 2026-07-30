const crypto = require('crypto');

const hashFile = (buffer) => crypto.createHash('sha256').update(buffer).digest('hex');

module.exports = hashFile;
