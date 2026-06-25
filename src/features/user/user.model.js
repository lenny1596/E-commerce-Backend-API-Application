export class UserModel {
  constructor(name, email, password, role) {
    this.name = name;
    this.email = email;
    this.password = password;
    this.role = role;
  }

  // methods
  static register(name, email, password, role) {
    const newUser = new UserModel(name, email, password, role);
    users.push(newUser);
    return newUser;
  }

  static login(email, password) {
    return users.find(
      (user) => user.email === email && user.password === password,
    );
  }
}

// initial data
const users = [
  {
    name: "John Doe",
    email: "john@example.com",
    password: "password123",
    role: "admin",
  },
  {
    name: "Jane Doe",
    email: "jane@example.com",
    password: "password123",
    role: "customer",
  },
];
