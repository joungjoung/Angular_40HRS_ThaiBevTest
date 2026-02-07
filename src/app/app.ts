import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { UserformService } from './shared/services/userform-service';
import { NotifyService } from './shared/services/notify-service';
import { OccupationResponseModel } from './shared/models/occupation-response-model';
import { YYYYMMDDToDDMMYYYY } from './shared/utility';
import { CardNotify } from './components/card-notify/card-notify';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ReactiveFormsModule, CardNotify],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  fb: FormBuilder = inject(FormBuilder);
  userFormService = inject(UserformService);
  notifyService = inject(NotifyService);

  userForm = this.fb.group({
    FirstName: ['', [Validators.required]],
    LastName: ['', [Validators.required]],
    Email: ['', [Validators.required, Validators.email]],
    PhoneNumber : ['', [Validators.required]],
    Profile: this.fb.control<File[]>([], [Validators.required]),
    BirthDay: ['', [Validators.required]],
    OccupationIds: this.fb.control<number[]>([], [Validators.required]),
    IsMale: [null, [Validators.required]],
  });

  occupations = signal<OccupationResponseModel[]>([]);
  selectedOccupationIds = signal<number[]>([]);

  selectedOccupations = computed(() => {
    const ids = this.selectedOccupationIds();
    const occupationList = this.occupations();
    return ids
      .map((id) => occupationList.find((occupation) => occupation.id === id))
      .filter((occupation): occupation is OccupationResponseModel => !!occupation);
  });
  
  protected readonly title = signal('Angular_40HRS_ThaiBevTest');


  constructor() {    
    this.loadOccupations();
  }

  loadOccupations() {
    this.userFormService.getAllOccupations().subscribe((data) => {
      // console.log(data);
      this.occupations.set(data);
    });
  }

  YYYYMMDDToDDMMYYYY(dateString: string): string {
    return YYYYMMDDToDDMMYYYY(dateString);
  }

  handleFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const newFiles = Array.from(input.files);
      const currentFiles = this.userForm.controls.Profile.value ?? [];
      this.userForm.controls.Profile.setValue([...currentFiles, ...newFiles]);
      input.value = '';
    }
  }

  removeFile(index: number) {
    const currentFiles = this.userForm.controls.Profile.value ?? [];
    this.userForm.controls.Profile.setValue(currentFiles.filter((_, i) => i !== index));
  }

  commitOccupation(event: Event, input: HTMLInputElement) {
    if (event instanceof KeyboardEvent) {
      event.preventDefault();
    }

    const name = input.value.trim();
    if (!name) {
      return;
    }

    const occupation = this.occupations().find((item) => item.name === name);
    if (!occupation) {
      this.userFormService.addOccupation({ name }).subscribe({
        next: (response) => {
          const newOccupation: OccupationResponseModel = {
            id: response.occupationId,
            name: name,
            userCount: 0
          };
          const updatedOccupations = [...this.occupations(), newOccupation];
          this.occupations.set(updatedOccupations);
          
          // Add to selected occupations
          const newIds = [...this.selectedOccupationIds(), newOccupation.id];
          this.selectedOccupationIds.set(newIds);
          this.userForm.controls.OccupationIds.setValue(newIds);
          
          input.value = '';
        },
        error: () => {
          this.notifyService.addNotification('Error adding occupation. Please try again.', 'error');
        }
      });
    } else {
      const ids = this.selectedOccupationIds();
      if (!ids.includes(occupation.id)) {
        const newIds = [...ids, occupation.id];
        this.selectedOccupationIds.set(newIds);
        this.userForm.controls.OccupationIds.setValue(newIds);
      }

      input.value = '';
    }
  }

  removeOccupation(id: number) {
    const newIds = this.selectedOccupationIds().filter((item) => item !== id);
    this.selectedOccupationIds.set(newIds);
    this.userForm.controls.OccupationIds.setValue(newIds);
  }
  
  clearForm() {
    this.userForm.reset();
    this.selectedOccupationIds.set([]);
  }

  sublitForm() {
    if (this.userForm.valid) {
      const formValue = this.userForm.value;
      const formData = new FormData();
      
      formData.append('FirstName', formValue.FirstName || '');
      formData.append('LastName', formValue.LastName || '');
      formData.append('Email', formValue.Email || '');
      formData.append('PhoneNumber', formValue.PhoneNumber || '');
      formData.append('BirthDay', formValue.BirthDay || '');
      formData.append('IsMale', String(formValue.IsMale || false));
      
      const files = formValue.Profile || [];
      files.forEach((file: File) => {
        formData.append('Profiles', file);
      });
      
      const occupationIds = formValue.OccupationIds || [];
      occupationIds.forEach((id: number) => {
        formData.append('OccupationIds', String(id));
      });

      this.userFormService.addUser(formData).subscribe({
        next: (response) => {
          // console.log('User added successfully:', response);
          this.notifyService.addNotification('Save data success id: ' + response.userId, 'success');
          this.clearForm();
        },
        error: (error) => {
          console.error('Error adding user:', error);
          this.notifyService.addNotification('Error adding user. Please try again.', 'error');
        }
      });
      
    } else {
      console.log('Form is invalid');
      this.userForm.markAllAsTouched();
      this.notifyService.addNotification('Error adding user. Some fields are invalid.', 'error');
    }

    // console.log("FirstName: " + this.userForm.value.FirstName);
    // console.log("LastName: " + this.userForm.value.LastName);
    // console.log("Email: " + this.userForm.value.Email);
    // console.log("Phone: " + this.userForm.value.PhoneNumber);
    // console.log("Profile: " + this.userForm.value.Profile);
    // console.log("BirthDay: " + this.userForm.value.BirthDay);
    // console.log("OccupationIds: " + this.userForm.value.OccupationIds);
    // console.log("Occupation: " + this.selectedOccupations().map(o => o.name).join(", "));
    // console.log("IsMale: " + this.userForm.value.IsMale);
  }
}
