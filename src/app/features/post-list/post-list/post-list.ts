import { Component, inject, signal } from '@angular/core';
import { PostService, Post } from '../../../core/services/post/post';
import { Spinner } from '../../../shared/components/spinner/spinner';

@Component({
  selector: 'app-post-list',
  imports: [Spinner],
  templateUrl: './post-list.html',
  styleUrl: './post-list.css',
})
export class PostList {
  private postService = inject(PostService);
  
  posts = signal<Post[]>([]);
  readonly baseUrl = 'https://jsonplaceholder.typicode.com/posts';

  fetchProducts(urlPath: string) {
    this.postService.getPosts(urlPath).subscribe({
      next: (data) => {
        this.posts.set(data);
      },
      error: () => {
        // Clear products on error to avoid stale data display
        this.posts.set([]);
      }
    });
  }
}
