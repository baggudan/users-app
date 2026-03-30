import { Component } from '@angular/core';
import { UserService } from '../services/user.service';
import { User } from '../models/user.model';
import { CommonModule } from '@angular/common';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-list-component',
  imports: [CommonModule, MatButtonModule, MatCardModule],
  templateUrl: './list-component.html',
  styleUrls: ['./list-component.scss']
})
export class ListComponent {
  constructor(private userService: UserService) {
  }

  get listOfUsers(): User[] {
    return this.userService.users;
  }

  deleteUser(index: number) {
    this.userService.deleteUser(index);
  }
}
