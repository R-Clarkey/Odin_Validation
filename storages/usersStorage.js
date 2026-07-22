class UsersStorage {
  constructor() {
    this.storage = {};
    this.id = 0;
  }

  addUser({ firstName, lastName, email, age, bio }) {
    const id = this.id;
    this.storage[id] = { id, firstName, lastName, email, age, bio };
    this.id++;
  }

  getUsers() {
    return Object.values(this.storage);
  }

  getUser(id) {
    return this.storage[id];
  }

  updateUser(id, { firstName, lastName, email, age, bio }) {
    this.storage[id] = { id, firstName, lastName, email, age, bio };
  }

  deleteUser(id) {
    delete this.storage[id];
  }

  searchUser(searchEmail){
    console.log("Search email", searchEmail)
    console.log(this.storage)
    for( let entity in this.storage){
      console.log(this.storage[entity]["email"])
      if(this.storage[entity]["email"] === searchEmail){
        return this.storage[entity]
      }
    }
    return 
  }
}

module.exports = new UsersStorage();
