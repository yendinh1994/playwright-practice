export const invalidLogins = [
  { id: 'TC02', title: 'sai mật khẩu', user: 'standard_user', pass: 'sai_pass', error: 'do not match' },
  { id: 'TC03', title: 'user bị khóa', user: 'locked_out_user', pass: 'secret_sauce', error: 'locked out' },
  { id: 'TC04', title: 'trống username', user: '', pass: 'secret_sauce', error: 'Username is required' },
  { id: 'TC05', title: 'trống password', user: 'standard_user', pass: '', error: 'Password is required' },
];