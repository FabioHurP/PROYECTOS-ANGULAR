import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { CounterComponent } from './counter/counter.component';


// Se utiliza  imports: [CounterComponent --> ya que el CounterComponent es un componente hijo del componente actual AppComponent
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CounterComponent, CommonModule, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit{
  title: string = 'Hola mundo angular desde componente!';
  
  subTitle = 'Contador con estado de session';
  
  users: string[] = ['Pepe', 'Maria', 'Juan', 'Andres'];
  
  visible: boolean = false;
  
  counter: number = 0;

  ngOnInit(): void {
    this.counter = parseInt(sessionStorage.getItem('counter')!) || 0;
  }

  setVisible(): void {
    this.visible = this.visible ? false : true;
    console.log('hemos hecho clic en setVisible');
  }

  setCounterSontoFa(counter: number): void{
    this.counter = counter
    
  }
}
