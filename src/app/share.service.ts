import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from './app.component';

@Injectable({
  providedIn: 'root'
})
export class ShareService {

  constructor(private http:HttpClient) { }

  get():Observable<any>{
    return this.http.get("https://localhost:7011/api/Employee")
  }
Add(str:User):Observable<User>{
  return this.http.post("https://localhost:7011/api/Employee",str)
}
}
