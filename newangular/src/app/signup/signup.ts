import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule , NgModel} from '@angular/forms';
import {Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-signup',
  imports: [CommonModule, FormsModule,RouterModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup implements OnInit {
constructor(public router:Router){}
ngOnInit() {
  const data = localStorage.getItem('signuser')
  if(data){
this.signuser= JSON.parse(data)
  }
}
username='';
email= '';
password='';


signuser: any={};

  


signup(){
if(this.username && this.email && this.password){
  const signdata = {
    username: this.username,
    email:  this.email,
    password:  this.password
  };
 let users: any[] = JSON.parse(localStorage.getItem('signuser') || '[]');

 users.push(signdata);

this.router.navigate(['login'])
localStorage.setItem('signuser',JSON.stringify(users));
console.log("test")
alert("signup successfully")

}
else{
  alert("Please fill the correct information")
}
}
}






