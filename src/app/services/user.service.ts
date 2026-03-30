import { Injectable } from '@angular/core';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})

export class UserService {
  users: User[] = [];
  private nextId: number = 1;

  addUser(user: User): void {
    user.id = this.nextId++;
    this.users.push(user);
  }; 

  deleteUser(index: number): void {
    this.users.splice(index, 1);
  } 
}
