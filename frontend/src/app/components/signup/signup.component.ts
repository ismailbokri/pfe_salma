import { Component, EventEmitter, Output } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { UserService, User } from '../../../../src/app/services/user.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router'; 
  

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, HttpClientModule, RouterModule],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})

export class SignupComponent {
  @Output() closeSignup = new EventEmitter<Event>();

  newUser = {
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'user'
  };

  isLoading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private http: HttpClient,
    private router: Router,
    private userService: UserService
  ) {}

  closeForm(event: Event): void {
    event.preventDefault();
    this.closeSignup.emit(event);
  }

  // Méthode pour gérer les changements d'input avec typage correct
  onInputChange(event: Event, field: keyof typeof this.newUser): void {
    const inputElement = event.target as HTMLInputElement;
    if (inputElement && inputElement.value !== undefined) {
      this.newUser[field] = inputElement.value;
    }
  }

onSubmit(): void {
  // Validation des champs
  if (!this.newUser.name || !this.newUser.email || !this.newUser.password|| !this.newUser.confirmPassword) {
    this.errorMessage = 'Tous les champs sont obligatoires';
    return;
  }

  if (this.newUser.password !== this.newUser.confirmPassword) {
    this.errorMessage = 'Les mots de passe ne correspondent pas';
    return;
  }

  if (this.newUser.password.length < 6) {
    this.errorMessage = 'Le mot de passe doit contenir au moins 6 caractères';
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(this.newUser.email)) {
    this.errorMessage = 'Veuillez entrer une adresse email valide';
    return;
  }

  this.isLoading = true;
  this.errorMessage = '';
  this.successMessage = '';



// Appel du service pour créer l'utilisateur
    this.userService.addUser(this.newUser).subscribe({
      next: (response) => {
        this.isLoading = false;
        
        if (response.success) {
          console.log('Utilisateur créé avec succès:', response);
          alert(`Utilisateur ${this.newUser.name} ajouté avec succès.`);
          this.resetForm();
          this.router.navigate(['/login']);
        } else {
          this.errorMessage = response.error || 'Erreur lors de la création de l\'utilisateur.';
        }
      },
      error: (error) => {
        this.isLoading = false;
        console.error('Erreur détaillée:', error);
        
        // Gestion des erreurs spécifiques
        if (error.message.includes('Email already exists') || error.message.includes('email est déjà utilisé')) {
          this.errorMessage = 'Un utilisateur avec cet email existe déjà.';
        } else if (error.message.includes('Impossible de se connecter au serveur')) {
          this.errorMessage = 'Impossible de se connecter au serveur. Vérifiez que le backend est démarré.';
        } else {
          this.errorMessage = error.message || 'Une erreur est survenue lors de la création de l\'utilisateur.';
        }
      }
    });
  }


  cancel() {
    this.router.navigate(['/users-list']);
  }

  resetForm() {
    this.newUser = {
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'user'
  };
    this.errorMessage = '';
  }

  // Méthode pour fermer le message d'erreur
  clearError() {
    this.errorMessage = '';
  }
}

