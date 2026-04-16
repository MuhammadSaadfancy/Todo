import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
constructor(public router: Router){}
task ='';
tasks: {text :string; date : string; day: string}[]=[]

  ngOnInit() {
   const data = localStorage.getItem('tasks');
   if(data){
    this.tasks = JSON.parse(data);

   }


  }
logout(){
  this.router.navigate(['login']);
}


add() {
  if (this.task.trim()) {

    const now = new Date();

    const newTask = {
      text: this.task,
      date: now.toLocaleDateString(),   
      day: now.toLocaleDateString('en-US', { weekday: 'long' }) 
    };

    this.tasks.push(newTask);

    localStorage.setItem('tasks', JSON.stringify(this.tasks));

    this.task = '';
  }
}

deleteTask(index: number) {
    this.tasks.splice(index, 1);

    
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }

}
