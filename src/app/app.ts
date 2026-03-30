import { Component, signal } from '@angular/core';
import { MatStepperModule  } from '@angular/material/stepper';
import { CommonModule } from '@angular/common';
import { UserComponent } from './user-component/user-component';
import { ListComponent } from './list-component/list-component';

@Component({
  selector: 'app-root',
  imports: [CommonModule, UserComponent, ListComponent, MatStepperModule],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {

}
