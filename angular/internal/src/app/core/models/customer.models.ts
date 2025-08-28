export class CustomerModel {
  code: string;
  contactTitle: string;
  contactName: string;
  companyName: string;
  customerType: string;
  statusCode: string;
  phoneNumber: string;
  email: string;
  countryCode: string;
  provinceCode: string;
  districtCode: string;
  communeCode: string;
  street: string;
  addressFull: string;
  createdAt: string;
  refCode: string;
}

export class CustomerCreateOrUpdateModel {
  code: string;
  contactTitle: string;
  contactName: string;
  companyName: string;
  customerType: string;
  statusCode: string;
  phoneNumber: string;
  email: string;
  countryCode: string;
  provinceCode: string;
  districtCode: string;
  communeCode: string;
  street: string;
  addressFull: string;
  createdAt: string;
  refCode: string;
}

export class CustomerLookupModel {
  code: string;
  name: string;
  refCode: string;
  companyName: string;
}
