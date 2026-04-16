import { Routes } from '@angular/router';
import { Form } from '@angular/forms';
import { Login } from './login/login';
import { Home } from './home/home';
import { Signup } from './signup/signup';
export const routes: Routes = [
    {path: '', component: Signup},
    {path: 'login', component: Login},
    {path: 'signup', component: Signup},
    {path: 'home',component: Home}
    

];
