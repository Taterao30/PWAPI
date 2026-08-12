require('dotenv').config();

function required(name) {
  const value = process.env[name];
  if (!value || !value.trim()) {
    throw new Error(`Required environment variable is missing: ${name}`);
  }
  return value.trim();
}

module.exports = {
  baseURI: process.env.BASE_URI || 'https://thinking-tester-contact-list.herokuapp.com',
  email: required('API_EMAIL'),
  password: required('API_PASSWORD')
};