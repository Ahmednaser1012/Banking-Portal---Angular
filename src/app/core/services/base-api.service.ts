import { inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export abstract class BaseApiService {
  protected http = inject(HttpClient);
  protected abstract resourceUrl: string;
  protected abstract idKey: string; 

  //cache implementation
  private cache = new BehaviorSubject<any[]>([]);
  private loaded = false;

   getAll(): Observable<any[]> {
    if (!this.loaded) {
      this.http.get<any[]>(this.resourceUrl).subscribe({
        next: (data) => {
          this.cache.next(data);
          this.loaded = true;
        },
        error: (err) => console.error('Load error:', err)
      });
    }
    return this.cache.asObservable();
  }

   getById(id: string): Observable<any> {
    return this.getAll().pipe(
      map(list => list.find(item => item[this.idKey] === id))
    );
  }

   create(newItem: any): void {
    const list = this.cache.value;
    this.cache.next([...list, newItem]);
  }

   update(id: string, changes: any): void {
    const list = this.cache.value;
    const updated = list.map(item =>
      item[this.idKey] === id ? { ...item, ...changes } : item
    );
    this.cache.next(updated);
  }

   delete(id: string): void {
    const list = this.cache.value;
    this.cache.next(list.filter(item => item[this.idKey] !== id));
  }

   clearCache(): void {
    this.loaded = false;
    this.cache.next([]);
  }
}
