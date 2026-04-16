import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';
import { Route ,Router,RouterModule} from '@angular/router';
@Component({
  selector: 'app-login',
  imports: [CommonModule,FormsModule,RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  constructor(private router :Router) { }
  username :string = '';
  password = '';
  isLoggedIn = false;



  login() {
    let userString = localStorage.getItem('signuser');
    let users : any= userString? JSON.parse(userString) :[];

const matchedUser = users.find(
      (user: any) => user.username === this.username && user.password === this.password
    );
    if(matchedUser){
 alert(`Login Successful  !Welcome ${matchedUser.username}!`);
      localStorage.setItem('isUserLoggedIn', JSON.stringify(true))
this.router.navigate(['home'])

}
else{
  alert("Incorrect username or password")
}
}




}


