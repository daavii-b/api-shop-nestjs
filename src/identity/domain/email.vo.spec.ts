import { Email } from './email.vo.js';
import { InvalidEmailError } from './invalid-email.error.js';

describe('Email', () => {
  it('should normalize the address trimmed lowercase', () => {
    const emailValue = ' Anatest@email.com.BR';

    const email = Email.create(emailValue);

    expect(email.toString()).toBe(emailValue.trim().toLowerCase());
  });

  it('should be equal to another email with same normalized address', () => {
    const emailValue = 'ana_email@email.com';
    const otherEmail = 'OtherEmail@email.com';

    const email = Email.create(emailValue);

    expect(email.equals(Email.create(emailValue.toUpperCase()))).toBe(true);
    expect(email.equals(Email.create(otherEmail))).toBe(false);
  });

  it.each([
    'invalid',
    123,
    '   ',
    '@invalid.email.com',
    'invalid@email',
    'invalid@',
    'invalid  @email.com',
    true,
    false,
  ])('should reject the invalide address "%s"', (value) => {
    expect(() => Email.create(value as string)).toThrow(InvalidEmailError);
  });

  it('should reject addresses longer than 254 characters', () => {
    const emailValue = `${'a'.repeat(64)}@${'b'.repeat(186)}.com`;

    expect(emailValue).toHaveLength(255);
    expect(() => Email.create(emailValue)).toThrow(InvalidEmailError);
  });

  it('should report the INVALID_EMAIL code with the rejected value', () => {
    expect(() => Email.create('ana')).toThrow(
      expect.objectContaining({
        code: 'INVALID_EMAIL',
        message: 'E-mail inválido: "ana".',
      }),
    );
  });
});
