// Validation helpers exported for tests and used by app
export function isValidEmail(email){
  if(!email) return false;
  // simple regex for demo purposes
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
}

export function isStrongPassword(pw){
  if(!pw) return false;
  // at least 8 chars, with letters and numbers
  return /(?=.{8,})(?=.*[A-Za-z])(?=.*\d)/.test(pw);
}

export function passwordsMatch(a,b){
  return a === b;
}

// DOM-bound validation for form events
export function validateRegisterForm(data){
  const errors = [];
  if(!data.name || data.name.trim().length<2) errors.push('Name required');
  if(!isValidEmail(data.email)) errors.push('Valid email required');
  if(!isStrongPassword(data.password)) errors.push('Password must be 8+ chars and include letters and numbers');
  if(!passwordsMatch(data.password, data.confirm)) errors.push('Passwords do not match');
  return errors;
}

export function validateLoginForm(data){
  const errors = [];
  if(!isValidEmail(data.email)) errors.push('Valid email required');
  if(!data.password) errors.push('Password required');
  return errors;
}

// For browser usage when imported as module in script type=module
if(typeof window !== 'undefined'){
  window.__validation = {isValidEmail, isStrongPassword, passwordsMatch, validateRegisterForm, validateLoginForm};
}
