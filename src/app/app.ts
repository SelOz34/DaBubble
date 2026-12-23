import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/** Root component that shows the current page. */
@Component({
    imports: [RouterOutlet],
    selector: 'app-root',
    styleUrl: './app.scss',
    templateUrl: './app.html',
})
export class App {}
