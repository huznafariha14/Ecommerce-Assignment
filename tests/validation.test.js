import { isValidEmail, isStrongPassword, passwordsMatch, validateRegisterForm, validateLoginForm } from '../js/validation.js';

describe('validation helpers', ()=>{
  test('valid email passes', ()=>{
    expect(isValidEmail('user@example.com')).toBe(true);
  });
  test('invalid email fails', ()=>{
    expect(isValidEmail('bad-email')).toBe(false);
  });
  test('strong password rule', ()=>{
    expect(isStrongPassword('abc12345')).toBe(true);
    expect(isStrongPassword('short1')).toBe(false);
  });
  test('passwords match', ()=>{
    expect(passwordsMatch('a','a')).toBe(true);
    expect(passwordsMatch('a','b')).toBe(false);
  });
});

describe('form validation flows', ()=>{
  test('register form errors for bad data', ()=>{
    const errs = validateRegisterForm({name:'',email:'x',password:'123',confirm:'456'});
    expect(errs.length).toBeGreaterThanOrEqual(3);
  });
  test('login form requires email and password', ()=>{
    const errs = validateLoginForm({email:'bad',password:''});
    expect(errs.length).toBeGreaterThanOrEqual(1);
  });
});
