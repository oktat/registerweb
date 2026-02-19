import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../shared/auth.service';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  private readonly auth = inject(AuthService)
  private readonly builder = inject(FormBuilder)

  protected readonly registerForm = this.builder.group({
    name: ['valaki'],
    email: ['valodiemail@valahol'],
    password: ['titok'],
    password_confirmation: ['titok'],
  })

  register() {
    console.log('regisztráció indul ...')
    this.auth.register(this.registerForm.value).subscribe({
      next: (res) => {
        console.log(res)
      },
      error: (err) => {
        console.error(err)
      }
    })
  }

}
