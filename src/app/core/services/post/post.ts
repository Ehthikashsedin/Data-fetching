import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, tap } from 'rxjs';

export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

@Injectable({
  providedIn: 'root',
})
export class PostService {
  private http = inject(HttpClient);
  
  // LRU Cache: Map preserves insertion order.
  private cache = new Map<string, Post[]>();
  private readonly MAX_CACHE_SIZE = 3;

  getPosts(url: string): Observable<Post[]> {
    if (this.cache.has(url)) {
      // LRU Hit: Retrieve data, delete it, and re-add to put it at the end (most recent)
      console.log(`[LRU Cache] Hit! Returning from cache: ${url}`);
      const data = this.cache.get(url)!;
      this.cache.delete(url);
      this.cache.set(url, data);
      
      // Return wrapped in Observable
      return of(data);
    } else {
      // LRU Miss: Fetch from network
      console.log(`[LRU Cache] Miss! Fetching from network: ${url}`);
      return this.http.get<Post[]>(url).pipe(
        tap((data) => {
          // Add to cache
          if (this.cache.size >= this.MAX_CACHE_SIZE) {
            // Evict oldest item
            const oldestKey = this.cache.keys().next().value;
            if (oldestKey) {
              console.log(`[LRU Cache] Evicting oldest item: ${oldestKey}`);
              this.cache.delete(oldestKey);
            }
          }
          this.cache.set(url, data);
        })
      );
    }
  }
}
