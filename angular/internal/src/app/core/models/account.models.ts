export class TicketRegisterRequestModel {
    CustomerType: string
    CompanyName?: string
    CompanyAddress?: string

    //Người đại diện
    CompanyRepresentative: string
    //Mã số thuế
    TaxCode?: string
    PhoneNumber: string
    Email: string

    // Địa chỉ nhận hàng
    ShippingAddress: string

    //SĐT người nhận hàng
    RecipientPhoneNumber: string

}

export class ServiceType {
    serviceCode: string
    name: string
}

export class CustomerType {
    code: string
    name: string
}

export class TicketModel {
    actionTime: string;
    companyAddress: string;
    companyName: string;
    companyRepresentative: string;
    createdAt: string;
    customerType: string;
    customerTypeName: string;
    email: string;
    note: string;
    phoneNumber: string;
    recipientPhoneNumber: string;
    serviceCode: string;
    serviceName: string;
    shippingAddress: string;
    stateCode: string;
    stateId: string;
    taxCode: string;
    ticketId: string;
    ticketType: string;
    isWaitingProcess: boolean
}

export class ApproveTicketRegisterRequestModel {
    CustomerCode: string;
    StateId: string;
    Note: string;
    OverrideData?: TicketRegisterRequestModel;

}

export class RejectTicketRegisterRequestModel {
    StateId: string;
    Note: string;
}

export class RejectTicketUpdateRequestModel {
    StateId: string;
    Note: string;
}

export class ApproveTicketUpdateRequestModel {
    StateId: string;
    Note: string;
}

export class AccountModel {
    code: string;
    customerType: string;
    companyName: string;
    companyAddress: string;
    companyRepresentative: string;
    taxCode: string;
    phoneNumber: string;
    email: string;
    serviceCode: string;
    serviceName: string;
    shippingAddress: string;
    recipientPhoneNumber: string;
    createdAt: Date;
    isActive: boolean;
    isCreatedAccount: boolean;
    hasUpdateRequest: boolean;
}

export class UpdateFormInfoModel {
    companyNameHasUpdate: boolean;
    companyNameUpdateStateId: string;
    companyCodeHasUpdate: boolean;
    companyCodeUpdateStateId: string;
    emailHasUpdate: boolean;
    emailUpdateStateId: string;
    addressHasUpdate: boolean;
    addressUpdateStateId: string;
    representativeHasUpdate: boolean;
    representativeUpdateStateId: string;
    taxCodeHasUpdate: boolean;
    taxCodeUpdateStateId: string;
    phoneNumberHasUpdate: boolean;
    phoneNumberUpdateStateId: string;
    shippingPhoneNumberHasUpdate: boolean;
    shippingPhoneNumberUpdateStateId: string;
    shippingAddressNumberHasUpdate: boolean;
    shippingAddressNumberUpdateStateId: string;
  }

  export class UpdateInfoTicketTypes{
    public shippingAddress = "UPDATE_CUSTOMER_SHIPPING_ADDRESS";
    public email =  "UPDATE_CUSTOMER_EMAIL";
    public phoneNumber  = "UPDATE_CUSTOMER_PHONE_NUMBER";
    public recipientPhoneNumber  = "UPDATE_CUSTOMER_RECIPIENT_PHONE_NUMBER";
    public taxCode = "UPDATE_CUSTOMER_TAX_CODE";
    public companyRepresentative = "UPDATE_CUSTOMER_COMPANY_REPRESENTATIVE";
    public companyAddress ="UPDATE_CUSTOMER_COMPANY_ADDRESS";
    public companyName = "UPDATE_CUSTOMER_COMPANY_NAME";
  }

  export class TicketUpdateModel {
    newValue: string;
    oldValue: string;
    stateId: string;
    ticketType: string;
  }

  export class SubAccountModel {
    displayName: string;
    email: string;
    isMain: boolean;
}

export class CreateUpdateSubAccountRequestModel{
    displayName : string;
    email: string;
    customerCode: string;
}


export class CreateUpdateAccountRequestModel {
    customerCode:string;
    
    companyName: string
    companyAddress: string

    //Người đại diện
    companyRepresentative: string
    //Mã số thuế
    taxCode: string
    phoneNumber: string
    email: string

    // Địa chỉ nhận hàng
    shippingAddress: string

    //SĐT người nhận hàng
    recipientPhoneNumber: string

}
