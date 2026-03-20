const UserController = require("./user-controller");
const User = require("./user");

const userController = new UserController();

test('add user to userController', () => {    
    let user = new User(1234,"Santiago", "santiago@generation.org");
    userController.add(user);    
    expect(userController.getUsers()).toContain(user);
  });

test('remove user to userController', () => {    
    let user = new User(1234,"Santiago", "santiago@generation.org");
    userController.add(user);    
    userController.remove(user);
    expect(userController.users).not.toContain(user);
  });

test('verify user is not in the list before adding', () =>{
  let user = new User(555, "Maria", "maria@gmail.com");
  expect(userController.getUsers()).not.toContain(user);
  userController.add(user);
  expect(userController.getUsers()).toContain(user);
});

test('remove a user that is not in the list', () =>{
  let userInList = new User(1, "Original", "original@test.com");
    let strangerUser = new User(99, "Stranger", "stranger@test.com");

    userController.add(userInList);
    let initialSize = userController.getUsers().length;
    
    userController.remove(strangerUser);
    
    expect(userController.getUsers().length).toBe(initialSize);
});

test('findByEmail: find an existing user', () =>{
  let email = "test@gmail.com";
  let user = new User(777, "Test user", email);
  userController.add(user);
  expect(userController.findByEmail(email)).toEqual(user);
});

test('findByEmail: return undefined for non-existing email', () => {
    expect(userController.findByEmail("non-existent@email.com")).toBeUndefined();
});

test('findById: find an existing user by ID', () => {
    let id = 888;
    let user = new User(id, "Id User", "id@test.com");
    userController.add(user);
    
    expect(userController.findById(id)).toEqual(user);
});

test('findById: return undefined for non-existing ID', () => {
    expect(userController.findById(999999)).toBeUndefined();
});