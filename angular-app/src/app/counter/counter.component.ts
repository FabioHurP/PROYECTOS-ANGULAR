import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-counter',
  standalone: true,
  imports: [],
  templateUrl: './counter.component.html'
})
export class CounterComponent implements OnInit {
  counter: number = 0;

  //Input porq es un parametro de entrada, es decir, es un valor que se le pasa al componente desde el componente padre. 
  //Compoenente padre AppComponent 
  @Input() title!: string;

  //Output porq es un parametro de salida, es decir, es un valor que se le pasa desde este componente hacia el componente padre q es AppComponent. 
  //Componente padre AppComponent 
  @Output() counterEmmit: EventEmitter<number> = new EventEmitter();

  ngOnInit(): void {
    this.counter = parseInt(sessionStorage.getItem('counter')!) || 0;
    //El localStorage es para guardar datos de manera persistente, mientras que el sessionStorage es para guardar datos de manera temporal, es decir, mientras dure la sesión del navegador. 
    //Una vez que se cierra el navegador, los datos guardados en el sessionStorage se eliminan.
    //Por lo tanto, si queremos que el contador se mantenga entre sesiones, debemos usar localStorage en lugar de sessionStorage.
    // this.counter = parseInt(localStorage.getItem('counter')!) || 0; 
    console.log('creando componente');
  }

  setCounter(): void {
    this.counter = this.counter + 1;
    sessionStorage.setItem('counter', this.counter.toString());
    this.counterEmmit.emit(this.counter);
  }
}
