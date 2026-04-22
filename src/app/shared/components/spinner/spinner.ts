import { Component, inject } from '@angular/core';
import { Loading } from '../../../core/services/loading/loading';

@Component({
  selector: 'app-spinner',
  imports: [],
  templateUrl: './spinner.html',
  styleUrl: './spinner.css',
})
export class Spinner {
  public loading = inject(Loading);
}
