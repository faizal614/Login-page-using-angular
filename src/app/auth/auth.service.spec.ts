import { AuthService } from './auth.service';

describe('Password Authentication Tests', () => {
  let service: AuthService;

  beforeEach(() => {
    service = new AuthService();
  });

  it('should authenticate faizal with correct password', () => {
    const result = service.login('faizal', 'faizal123');
    expect(result).toBe(true);
  });

  it('should authenticate admin with correct password', () => {
    const result = service.login('admin', 'admin098');
    expect(result).toBe(true);
  });

  it('should authenticate devops with correct password', () => {
    const result = service.login('devops', 'devops123');
    expect(result).toBe(true);
  });

  it('should reject login with wrong password', () => {
    const result = service.login('faizal', 'wrongpassword');
    expect(result).toBe(false);
  });

  it('should reject login with unknown username', () => {
    const result = service.login('unknown', 'anypassword');
    expect(result).toBe(false);
  });
});
