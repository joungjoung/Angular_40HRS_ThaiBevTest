export interface AddUserRequestModel {
  FirstName: string;
  LastName: string;
  Email: string;
  PhoneNumber: string;
  BirthDay: string;
  IsMale: boolean;
  Profiles: File[];
  OccupationIds: number[];
}
