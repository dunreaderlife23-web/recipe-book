export function login(username) {
  if (!username) return '请输入用户名';
  return '欢迎回来，' + username + '！';
}
