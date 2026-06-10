export interface User {
  id: string;
  username: string;
  email: string;
}

export class UserModel {
  constructor(public user: User) {}
  // Placeholder methods
}
