import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService, User } from '../../../../services/user.service'; // Ajustez le chemin
import { Router } from '@angular/router'; // Ajouter cette importation

@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users-list.component.html',
  styleUrls: ['./users-list.component.css']
})
export class UsersListComponent implements OnInit {

  users: User[] = [];
  loading = false;
  errorMessage = '';

  showAddPopup = false;
  showEditPopup = false;

  newUser: User = { name: '', email: '', password: '', role: 'user' };
  editUserIndex: number | null = null;
  editUserData: User = { name: '', email: '', password: '', role: 'user' };

  constructor(private userService: UserService,private router: Router) {}

  ngOnInit() {
    this.loadUsers();
  }

  // Charger tous les utilisateurs
  loadUsers() {
    this.loading = true;
    this.errorMessage = '';

    this.userService.getAllUsers().subscribe({
      next: (response) => {
        this.loading = false;
        if (response.success && response.users) {
          this.users = response.users;
        } else {
          this.errorMessage = response.error || 'Erreur lors du chargement des utilisateurs';
        }
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = error.message || 'Erreur de connexion au serveur';
        console.error('Erreur loadUsers:', error);
      }
    });
  }

  openAddPopup() {
    this.showAddPopup = true;
  }

  closeAddPopup() {
    this.showAddPopup = false;
    this.resetForm();
  }

  // Ajouter un utilisateur
  addUser() {
    if (!this.newUser.name || !this.newUser.email || !this.newUser.password) {
      alert('Veuillez remplir tous les champs.');
      return;
    }

    this.loading = true;
    this.userService.addUser(this.newUser).subscribe({
      next: (response) => {
        this.loading = false;
        if (response.success) {
          this.loadUsers(); // Recharger la liste
          this.closeAddPopup();
          alert('Utilisateur ajouté avec succès!');
        } else {
          this.errorMessage = response.error || "Erreur lors de l'ajout";
        }
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = error.message;
        console.error('Erreur addUser:', error);
        alert('Erreur: ' + error.message);
      }
    });
  }

  openEditPopup(index: number) {
    this.editUserIndex = index;
    this.editUserData = { ...this.users[index], password: '' };
    this.showEditPopup = true;
  }

  closeEditPopup() {
    this.showEditPopup = false;
    this.editUserIndex = null;
  }

  // Mettre à jour un utilisateur
  updateUser() {
    if (this.editUserIndex === null) return;
    
    const user = this.users[this.editUserIndex];
    if (!user._id) {
      alert('ID utilisateur manquant');
      return;
    }

    if (!this.editUserData.name || !this.editUserData.email) {
      alert('Nom et email sont obligatoires.');
      return;
    }

    this.loading = true;
    const updateData = {
      name: this.editUserData.name,
      email: this.editUserData.email,
      role: this.editUserData.role
    };

    this.userService.updateUser(user._id, updateData).subscribe({
      next: (response) => {
        this.loading = false;
        if (response.success) {
          this.loadUsers(); // Recharger la liste
          this.closeEditPopup();
          alert('Utilisateur modifié avec succès!');
        } else {
          this.errorMessage = response.error || 'Erreur lors de la modification';
        }
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = error.message;
        console.error('Erreur updateUser:', error);
        alert('Erreur: ' + error.message);
      }
    });
  }

  // Supprimer un utilisateur
  deleteUser(index: number) {
    const user = this.users[index];
    if (!user._id) {
      alert('ID utilisateur manquant');
      return;
    }

    if (confirm('Confirmer la suppression ?')) {
      this.loading = true;
      this.userService.deleteUser(user._id).subscribe({
        next: (response) => {
          this.loading = false;
          if (response.success) {
            this.loadUsers(); // Recharger la liste
            alert('Utilisateur supprimé avec succès!');
          } else {
            this.errorMessage = response.error || 'Erreur lors de la suppression';
          }
        },
        error: (error) => {
          this.loading = false;
          this.errorMessage = error.message;
          console.error('Erreur deleteUser:', error);
          alert('Erreur: ' + error.message);
        }
      });
    }
  }

  resetForm() {
    this.newUser = { name: '', email: '', password: '', role: 'user' };
  }
   
  navigateToAddUser() {
    this.router.navigate(['/home/add-user']);
  }
}