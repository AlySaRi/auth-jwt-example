// En una app real, esto sería una base de datos
let users = [
  {
    id: 1,
    email: 'maria@email.com',
    // Password: "123456" cifrado con bcrypt
    password: '$2b$10$Ku3rDOL/A4rhK75WftyH/usmcw276sKtsvdoP9UOFOCEG8vXueNT2'
  }
];

// Buscar usuario por email
export const findUserByEmail = (email) => {
  return users.find(user => user.email === email);
};

// Buscar usuario por ID
export const findUserById = (id) => {
  return users.find(user => user.id === id);
};

// Crear nuevo usuario
export const createUser = (email, hashedPassword) => {
  const newUser = {
    id: users.length + 1,
    email,
    password: hashedPassword
  };
  users.push(newUser);
  return newUser;
};