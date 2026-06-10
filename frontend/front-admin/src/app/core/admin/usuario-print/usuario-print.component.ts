import { RouterModule } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
    selector: 'app-usuario-print',
    imports: [
        FormsModule,
        RouterModule,
        ReactiveFormsModule
    ],
    templateUrl: './usuario-print.component.html',
    styleUrl: './usuario-print.component.css'
})
export default class UsuarioPrintComponent implements OnInit {
  ngOnInit(): void {}}
