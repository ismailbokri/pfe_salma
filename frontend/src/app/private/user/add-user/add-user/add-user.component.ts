import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UserService, User } from '../../../../services/user.service';

@Component({
  selector: 'app-add-user',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-user.component.html',
  styleUrls: ['./add-user.component.css']
})
export class AddUserComponent {

  // Form model
  newUser: User = {
    name: '',
    email: '',
    password: '',
    role: 'user'
  };

  isLoading = false;
  errorMessage = '';

  constructor(
    private router: Router,
    private userService: UserService
  ) {}

  addUser() {
    // Validation des champs requis
    if (!this.newUser.name || !this.newUser.email || !this.newUser.password) {
      this.errorMessage = 'Veuillez remplir tous les champs obligatoires.';
      return;
    }

    // Validation de l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.newUser.email)) {
      this.errorMessage = 'Veuillez entrer une adresse email valide.';
      return;
    }

    // Validation du mot de passe
    if (this.newUser.password.length < 6) {
      this.errorMessage = 'Le mot de passe doit contenir au moins 6 caractères.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    // Appel du service pour créer l'utilisateur
    this.userService.addUser(this.newUser).subscribe({
      next: (response) => {
        this.isLoading = false;
        
        if (response.success) {
          console.log('Utilisateur créé avec succès:', response);
          alert(`Utilisateur ${this.newUser.name} ajouté avec succès.`);
          this.resetForm();
          this.router.navigate(['/users-list']);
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
      role: 'user'
    };
    this.errorMessage = '';
  }

  // Méthode pour fermer le message d'erreur
  clearError() {
    this.errorMessage = '';
  }
}