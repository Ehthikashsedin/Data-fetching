import { Component } from '@angular/core';
import { PostList } from './features/post-list/post-list/post-list';

@Component({
  selector: 'app-root',
  imports: [PostList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
