import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators, ValidationErrors, ValidatorFn, AbstractControl } from '@angular/forms';
import { UserService } from '../services/user.service';
import { CommonModule } from '@angular/common';

import { MatFormFieldModule } from '@angular/material/form-field'; 
import { MatInputModule } from '@angular/material/input'; 
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-user-component',
  imports: [ 
    CommonModule, 
    ReactiveFormsModule, 
    MatFormFieldModule, 
    MatInputModule, 
    MatButtonModule,
    MatSnackBarModule 
  ],
  templateUrl: './user-component.html',
  styleUrls: ['./user-component.scss']
})
export class UserComponent {
    userForm : FormGroup = new FormGroup({
    "name": new FormControl("", Validators.required),
    "surname": new FormControl("", Validators.required),
    "patronymic": new FormControl("", Validators.required),
    "email": new FormControl("", [
      Validators.required, 
      Validators.email,
      ruEmailValidator()
    ])
  });
  constructor(
    private userService: UserService,
    private snackBar: MatSnackBar
  ) {}
  onSubmit() {
    if (this.userForm.valid){
      const user = this.userForm.value;
      this.userService.addUser(user);
      this.userForm.reset();
      this.snackBar.open('Пользователь добавлен', 'Закрыть', {
        duration: 3000,
        horizontalPosition: 'right',
        verticalPosition: 'bottom',
      });
    };
  }
}

export function ruEmailValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    const emailRegex = /^[^@\s]+@[^@\s]+\.ru$/i; 
    return value && !emailRegex.test(value) ? { ruEmail: true } : null;
  }
}