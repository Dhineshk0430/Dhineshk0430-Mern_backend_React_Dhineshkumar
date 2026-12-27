export const STORAGE_KEYS = {
  USERS: 'day11_users',
  CURRENT_USER: 'day11_current_user',
}

export const INITIAL_REGISTER_DATA = {
  userName: '',
  userEmail: '',
  userPassword: '',
}

export const INITIAL_LOGIN_DATA = {
  userEmail: '',
  userPassword: '',
}

export const REGISTER_FIELDS = [
  {
    label: 'Name',
    name: 'userName',
    type: 'text',
    placeholder: 'Enter your name',
  },
  {
    label: 'Email',
    name: 'userEmail',
    type: 'email',
    placeholder: 'Enter your email',
  },
  {
    label: 'Password',
    name: 'userPassword',
    type: 'password',
    placeholder: 'Enter password',
  },
]

export const LOGIN_FIELDS = [
  {
    label: 'Email',
    name: 'userEmail',
    type: 'email',
    placeholder: 'Enter your email',
  },
  {
    label: 'Password',
    name: 'userPassword',
    type: 'password',
    placeholder: 'Enter password',
  },
]
