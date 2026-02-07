import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { OccupationResponseModel } from '../models/occupation-response-model';
import { AddOccupationRequestModel } from '../models/add-occupation-request-model';
import { AddOccupationResponseModel } from '../models/add-occupation-response-model';
import { AddUserResponseModel } from '../models/add-user-response-model';

@Injectable({
  providedIn: 'root',
})
export class UserformService {
  private http: HttpClient = inject(HttpClient);
  private apiUrl = 'http://127.0.0.1:5062/api/Users';

  getAllOccupations() {
    return this.http.get<OccupationResponseModel[]>(`${this.apiUrl}/occupations`);
  }

  addOccupation(occupation: AddOccupationRequestModel) {
    return this.http.post<AddOccupationResponseModel>(`${this.apiUrl}/occupations`, occupation);
  }

  addUser(formData: FormData) {
    return this.http.post<AddUserResponseModel>(`${this.apiUrl}`, formData);
  }
}
